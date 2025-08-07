import { ArticleSummary } from "@/type/type";
import ArticleInfo from "./ArticleInfo";
import CardIcon from "./CardIcon";
import Link from "next/link";

interface ArticleCardProps {
  article: ArticleSummary;
}

export default function ArticleCard(props: ArticleCardProps) {
  return (
    <>
      <Link href={`/articles/${props.article.id}`}>
        <div className="min-h-[200px] rounded-sm shadow-sm">
          <CardIcon iconUrl={props.article.iconUrl}/>
          <ArticleInfo articleInfo={props.article}/>
        </div>
      </Link>
    </>
  );
}
