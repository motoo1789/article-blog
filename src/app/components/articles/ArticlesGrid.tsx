"use client";

import { getArticles } from "@/feature/articles";
import { ArticleSummary } from "@/type/type";
import { useEffect, useState } from "react";
import ArticleCard from "./ArticleCard";

export default function ArticlesGrid(props: { query: string }) {
  const [articles, setArticles] = useState<ArticleSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchArticles = async () => {
    try {
      console.log("fetchArticles");
      console.log(props.query);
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

  useEffect(() => {
    fetchArticles();
  }, [props.query])
  
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
      {/* 記事カード */}
      {articles.map((article) => {
        return <ArticleCard key={article.id} article={article} />;
      })}
    </div>
  );
}
