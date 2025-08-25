"use client";

import { useEffect, useState } from "react";
import RoundButton from "@/components/ui/RoundButton";
import { getArticle, updateArticle } from "@/feature/articles/articles";

// 分割したコンポーネントをインポート
import {
  ArticleFormProvider,
  ArticleFormData,
} from "@/app/components/articles/forms/ArticleFormContext";
import TitleInput from "@/app/components/articles/forms/TitleInput";
import TagSelector from "@/app/components/articles/forms/TagSelector";
import MarkdownEditor from "@/app/components/articles/forms/MarkdownEditor";
import PublishSettingsModal from "@/app/components/articles/forms/PublishSettingsModal";
import { Article, Tag } from "@/type/type";
import { usePathname } from "next/navigation";
import { getTags } from "@/feature/articles/tags";

export default function EditPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();
  const id = pathname.split("/").pop() || "";
  const [article, setArticle] = useState<Article | null>(null);
  const [tags, setTags] = useState<Tag[] | null>(null);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      try {
        getArticle(id).then((fetchedArticle) => {
          console.log("edit page useEffect fetchedArticle", fetchedArticle);
          setArticle(fetchedArticle);
        });
      } catch (err) {
        setError(true);
        console.log("Error fetching article:", err);
      }
    }
  }, [id]);

  const handleSubmit = (data: ArticleFormData) => {
    console.log("Form submitted with data:", data);

    const publishedAt = new Date(data.publishDate + "T00:00:00");
    const [hours, minutes] = data.publishTime.split(":");
    publishedAt.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    const articleData = {
      title: data.title,
      body: data.body,
      tagIds: data.tags.map((tag) => parseInt(tag)),
      publishedAt: publishedAt.toISOString(),
      published: data.publishStatus === "public",
      authorId: 1,
      iconId: 1,
    };

    updateArticle(id, articleData);
  };

  return (
    <ArticleFormProvider onSubmit={handleSubmit}>
      <div className="flex h-full flex-col">
        <div className="mb-4 flex justify-between gap-4">
          <div className="text-3xl font-bold">記事編集</div>
          <RoundButton
            label="投稿設定"
            color="blue"
            colorStrong={500}
            onClick={() => setIsModalOpen(true)}
          />
        </div>

        <TitleInput value={article?.title} />
        <TagSelector />
        <MarkdownEditor value={article?.body} />

        <PublishSettingsModal
          publishDate={
            article?.publishedAt ? new Date(article.publishedAt) : undefined
          }
          publishStatus={article?.published ? "public" : "private"}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          publishTime={undefined}
        />
      </div>
    </ArticleFormProvider>
  );
}
