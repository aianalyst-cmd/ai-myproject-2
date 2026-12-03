import { NextResponse } from "next/server";
import { createPublicSupabaseClient } from "@/lib/supabase/server";

type ContactBody = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

function asTrimmedString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return value.trim();
}

function validateContact(body: ContactBody):
  | { ok: true; name: string; email: string; message: string }
  | { ok: false; error: string } {
  const name = asTrimmedString(body.name);
  const email = asTrimmedString(body.email);
  const message = asTrimmedString(body.message);

  if (!name || !email || !message) {
    return { ok: false, error: "すべての項目を入力してください。" };
  }

  if (name.length > 100) {
    return { ok: false, error: "お名前は100文字以内で入力してください。" };
  }

  if (email.length > 255) {
    return { ok: false, error: "メールアドレスは255文字以内で入力してください。" };
  }

  if (message.length > 3000) {
    return { ok: false, error: "お問い合わせ内容は3000文字以内で入力してください。" };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "メールアドレスの形式が正しくありません。" };
  }

  return { ok: true, name, email, message };
}

export async function POST(request: Request) {
  let body: ContactBody;

  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return NextResponse.json({ error: "リクエスト形式が正しくありません。" }, { status: 400 });
  }

  const validated = validateContact(body);
  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  try {
    const { error } = await createPublicSupabaseClient()
      .from("contacts")
      .insert({
        name: validated.name,
        email: validated.email,
        message: validated.message,
      });

    if (error) {
      console.error("[contact] insert failed:", error.message, {
        code: error.code,
        details: error.details,
        hint: error.hint,
      });
      return NextResponse.json(
        { error: "お問い合わせの保存に失敗しました。しばらくしてから再度お試しください。" },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("[contact] unexpected error:", error);
    return NextResponse.json(
      { error: "サーバーエラーが発生しました。しばらくしてから再度お試しください。" },
      { status: 500 },
    );
  }
}
