"use client";
import { getArticle } from "@/feature/articles/articles";
import { Article } from "@/type/type";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function ArticlePage() {
  const pathname = usePathname();
  const id = pathname.split("/").pop() || "";
  const [article, setArticle] = useState<Article | null>(null);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      try {
        getArticle(id).then((fetchedArticle) => {
          console.log("fetchedArticle", fetchedArticle);
          setArticle(fetchedArticle);
        });
      } catch (err) {
        setError(true);
        console.log("Error fetching article:", err);
      }
    }
  }, [id]);

  return (
    <div className="flex h-full flex-col">
      <div className="justify-between gap-4 pb-4">
        <div className="text-3xl font-bold">{article?.title}</div>
      </div>

      <div className="w-full flex-1 bg-white dark:bg-gray-700">
        <div className="prose prose-gray dark:prose-invert prose-headings:text-gray-900 prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-p:text-gray-700 prose-strong:text-gray-900 prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded dark:prose-headings:text-white dark:prose-p:text-gray-300 dark:prose-strong:text-white dark:prose-code:bg-gray-800 max-w-none p-6">
          <ReactMarkdown
            components={{
              code({ node, className, children, ...props }: any) {
                const match = /language-(\w+)/.exec(className || "");
                const isInline = !match;

                return !isInline ? (
                  <SyntaxHighlighter
                    style={oneDark as any}
                    language={match[1]}
                    PreTag="div"
                    className="rounded-lg"
                  >
                    {String(children).replace(/\n$/, "")}
                  </SyntaxHighlighter>
                ) : (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              },
            }}
          >
            {article?.body || "記事を読み込み中..."}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
