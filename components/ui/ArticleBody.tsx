"use client";

interface Props {
  html: string;
}

export default function ArticleBody({ html }: Props) {
  return (
    <div
      className="article-body"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
