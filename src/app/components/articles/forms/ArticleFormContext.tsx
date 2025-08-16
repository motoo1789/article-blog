"use client";

import { createContext, useContext, ReactNode } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// スキーマ定義
export const articleSchema = z.object({
  title: z
    .string({ message: "型が違います" })
    .min(1, { message: "タイトルは必須です" })
    .max(50, { message: "タイトルは50文字以内にしてください" }),
  tags: z
    .array(z.string({ message: "型が違います" }))
    .min(1, { message: "タグは必須です" })
    .max(5, "タグは５つまでつけられます"),
  body: z
    .string()
    .min(1, { message: "本文は必須です" })
    .max(10000, { message: "本文は10000文字以内にしてください" }),
  publishDate: z.string({ message: "公開日は必須です" }),
  publishTime: z.string().min(1, { message: "公開時間は必須です" }),
  publishStatus: z.enum(["public", "private"], {
    message: "公開ステータスを選択してください",
  }),
});

export type ArticleFormData = z.infer<typeof articleSchema>;

interface ArticleFormContextType {
  form: UseFormReturn<ArticleFormData>;
  onSubmit: (data: ArticleFormData) => void;
}

const ArticleFormContext = createContext<ArticleFormContextType | null>(null);

interface ArticleFormProviderProps {
  children: ReactNode;
  onSubmit: (data: ArticleFormData) => void;
}

export function ArticleFormProvider({
  children,
  onSubmit,
}: ArticleFormProviderProps) {
  const form = useForm<ArticleFormData>({
    resolver: zodResolver(articleSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      title: "",
      tags: [],
      body: "",
      publishDate: new Date().toISOString().split("T")[0],
      publishTime: "",
      publishStatus: "private",
    },
  });

  return (
    <ArticleFormContext.Provider value={{ form, onSubmit }}>
      {children}
    </ArticleFormContext.Provider>
  );
}

export function useArticleForm() {
  const context = useContext(ArticleFormContext);
  if (!context) {
    throw new Error("useArticleForm must be used within ArticleFormProvider");
  }
  return context;
}
