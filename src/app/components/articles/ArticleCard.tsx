import { ArticleSummary } from "@/type/type";
import ArticleInfo from "./ArticleInfo";
import CardIcon from "./CardIcon";
import Link from "next/link";
import Tag from "../atoms/tag";
import RoundButton from "@/components/ui/RoundButton";

interface ArticleCardProps {
  article: ArticleSummary;
  popup: () => void;
  edit:  () => void;
}

export default function ArticleCard(props: ArticleCardProps) {
  return (
    <>
      <Link href={`/articles/${props.article.id}`}>
        <div className="min-h-[200px] rounded-sm shadow-sm">
          <CardIcon iconUrl={props.article.iconUrl}/>
          <ArticleInfo articleInfo={props.article}/>
          <div className="flex gap-2 justify-between py-2 px-10">
            <RoundButton label="編集" color="green" colorStrong={500} onClick={props.edit} />
            <RoundButton label="削除" color="red" colorStrong={500} onClick={props.popup} />
          </div>
        </div>
      </Link>
    </>
  );
}
