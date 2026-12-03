/** サイト全体の「最終更新日」表示用（日本時間の年月日） */
export function formatLastUpdatedJa(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
