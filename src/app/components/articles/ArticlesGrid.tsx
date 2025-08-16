"use client";

import { deleteArticle, getArticles } from "@/feature/articles/articles";
import { ArticleSummary } from "@/type/type";
import { useEffect, useState } from "react";
import ArticleCard from "./ArticleCard";
import RoundButton from "@/components/ui/RoundButton";
import clsx from "clsx";
import { useRouter } from "next/navigation";

export default function ArticlesGrid(props: { query: string }) {
  const router = useRouter();
  const [articles, setArticles] = useState<ArticleSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState<string | null>(null);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      setError(null);
      const responseArticles = await getArticles(props.query);
      setArticles(responseArticles);
    } catch (err) {
      setError(err instanceof Error ? err.message : "エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  const deleteRequest = async () => {
    try {
      const response = await deleteArticle(isPopupOpen);
      if (response) {
        console.log(response);
        setIsPopupOpen(null);

        setArticles(prevArticles => 
          prevArticles.filter(article => article.id !== parseInt(isPopupOpen || '0'))
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "エラーが発生しました");
    }
  }

  useEffect(() => {
    fetchArticles();
  }, [props.query]);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
        {/* 記事カード */}
        {articles.map((article) => {
          return (
            <ArticleCard
              key={article.id}
              article={article}
              popup={() => setIsPopupOpen(String(article.id))}
              edit ={() => router.push(`/articles/edit/${article.id}`)}
            />
          );
        })}
      </div>
      <div
        className={clsx(
          "fixed top-0 left-0 z-30 flex h-full w-full items-center justify-center bg-black/75",
          {
            hidden: !isPopupOpen,
            block: isPopupOpen,
          }
        )}
        onClick={() => {
          
        }}
      >
        <div
          className="items-left relative z-40 flex min-w-[300px] flex-col text-center rounded-lg bg-white px-10 py-4"
          onClick={(e) => e.stopPropagation()}
        >
          <p>記事ID:{isPopupOpen}を本当に記事を削除しますか？</p>
          <div className="flex justify-center">
            <RoundButton
              label="削除"
              margin="m-4"
              color="red"
              colorStrong={500}
              onClick={() => {deleteRequest()}}
            />
            <RoundButton
              label="キャンセル"
              margin="m-4"
              color="blue"
              colorStrong={500}
              onClick={() => {setIsPopupOpen(null)}}
            />
          </div>
        </div>
      </div>
    </>
  );
}
