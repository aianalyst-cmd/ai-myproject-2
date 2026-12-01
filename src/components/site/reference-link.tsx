type ReferenceLinkProps = {
  url: string;
  title?: string | null;
  className?: string;
};

export function ReferenceLink({ url, title, className }: ReferenceLinkProps) {
  const label = title?.trim() ? title.trim() : url;

  return (
    <p className={className}>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-start gap-1 font-medium text-blue-600 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-500 dark:text-blue-400 dark:decoration-blue-700"
      >
        <span aria-hidden="true">🔗</span>
        <span>
          参考・公式情報：{label}
        </span>
      </a>
    </p>
  );
}
