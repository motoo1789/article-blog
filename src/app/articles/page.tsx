// 
import ArticleCard from "../components/articles/ArticleCard";
import { ArticleSummary } from "@/type/type";
import SearchSection from "../components/articles/SearchSection";
import ArticlesGrid from "../components/articles/ArticlesGrid";
import RoundButton from "@/components/ui/RoundButton";
import { useState } from "react";

export default async function ArticlesPage(props: {
  searchParams?: Promise<{
    query?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || "";
  

  return (
    <>
      <div className="mb-4 text-3xl font-bold">記事一覧</div>
      {/* 検索フォーム */}
      <SearchSection />
      {/* 検索フォーム */}
      {/* 記事カード */}
      <ArticlesGrid query={query} />

      
    </>
  );
}
