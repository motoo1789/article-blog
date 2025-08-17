"use client";
import { useState } from "react";
import RoundButton from "@/components/ui/RoundButton";
import { postArticle } from "@/feature/articles/articles";
import {
  ArticleFormProvider,
  ArticleFormData,
} from "../../components/articles/forms/ArticleFormContext";
import TitleInput from "../../components/articles/forms/TitleInput";
import TagSelector from "../../components/articles/forms/TagSelector";
import MarkdownEditor from "../../components/articles/forms/MarkdownEditor";
import PublishSettingsModal from "../../components/articles/forms/PublishSettingsModal";

export default function CreatePage() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleSubmit = (data: ArticleFormData) => {
    console.log("postArticle called with data:", data);

    // publishDateとpublishTimeを連結
    const publishedAt = new Date(data.publishDate);
    const [hours, minutes] = data.publishTime.split(":");
    publishedAt.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    // API側が期待するJSON形式でデータを準備
    const articleData = {
      title: data.title,
      body: data.body,
      tagIds: data.tags.map((tag) => parseInt(tag)), // stringをnumberの配列に変換
      publishedAt: publishedAt.toISOString(),
      published: data.publishStatus === "public", // booleanに変換
      authorId: 1, // numberとして送信
      iconId: 1, // numberとして送信
    };

    console.log("FormData contents:", articleData);
    // ここで実際のAPI呼び出しを行う
    postArticle(articleData);
  };

  return (
    <ArticleFormProvider onSubmit={handleSubmit}>
      <div className="flex h-full flex-col">
        <div className="mb-4 flex justify-between gap-4">
          <div className="text-3xl font-bold">新規作成</div>
          <RoundButton label="投稿設定" color="blue" colorStrong={500} onClick={() => setIsPopupOpen(true)} />
        </div>

        <TitleInput value={undefined} />
        <TagSelector />
        <MarkdownEditor />

        <PublishSettingsModal
          publishDate={new Date()}
          publishTime=""
          publishStatus="private"
          isOpen={isPopupOpen}
          onClose={() => setIsPopupOpen(false)}
        />
      </div>
    </ArticleFormProvider>
  );
}
