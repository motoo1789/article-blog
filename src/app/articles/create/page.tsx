"use client";

import { useState } from "react";
import RoundButton from "@/components/ui/RoundButton";
import { postArticle } from "@/feature/articles/articles";

// 分割したコンポーネントをインポート
import { ArticleFormProvider, ArticleFormData } from "@/app/components/articles/forms/ArticleFormContext";
import TitleInput from "@/app/components/articles/forms/TitleInput";
import TagSelector from "@/app/components/articles/forms/TagSelector";
import MarkdownEditor from "@/app/components/articles/forms/MarkdownEditor";
import PublishSettingsModal from "@/app/components/articles/forms/PublishSettingsModal";

export default function CreatePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (data: ArticleFormData) => {
    console.log("Form submitted with data:", data);

    const publishedAt = new Date(data.publishDate);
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

    postArticle(articleData);
  };

  return (
    <ArticleFormProvider onSubmit={handleSubmit}>
      <div className="flex h-full flex-col">
        <div className="mb-4 flex justify-between gap-4">
          <div className="text-3xl font-bold">新規作成</div>
          <RoundButton 
            label="投稿設定" 
            color="blue" 
            colorStrong={500} 
            onClick={() => setIsModalOpen(true)} 
          />
        </div>

        <TitleInput value={undefined} />
        <TagSelector />
        <MarkdownEditor value={undefined} />

        <PublishSettingsModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)} publishDate={undefined} publishStatus={""}        />
      </div>
    </ArticleFormProvider>
  );
}