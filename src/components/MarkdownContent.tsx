import { marked } from "marked";

export default function MarkdownContent({ body }: { body: string }) {
  const html = marked.parse(body, { async: false }) as string;
  return (
    <div
      className="prose-content"
      // Content is authored locally by the site owner via data/blog-posts JSON files,
      // not user-submitted at runtime, so this is safe for a static export.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
