import ArticleInfo from "./ArticleInfo";
import CardIcon from "./CardIcon";

export default function ArticleCard() {
  return (
    <>
      <div className="min-h-[200px] rounded-sm shadow-sm">
        <CardIcon />
        <ArticleInfo />
      </div>
    </>
  );
}
