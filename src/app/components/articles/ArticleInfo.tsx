import { ArticleSummary } from "@/type/type";
import Tag from "../atoms/tag";

interface ArticleInfoProps {
  articleInfo: ArticleSummary;
}

export default function ArticleInfo(props: ArticleInfoProps) {
  return (
    <>
      <div className="p-4">
        <p className="pb-2">{props.articleInfo.title}</p>
        <div className="flex flex-wrap gap-2">
          {props.articleInfo.tags.map((tag) => {
            return <Tag key={tag.id} tag={tag.name} color={tag.color} colorStrong={100} />
          })}
        </div>
      </div>
    </>
  );
}
