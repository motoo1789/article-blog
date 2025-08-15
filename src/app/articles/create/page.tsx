"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import clsx from "clsx";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import MarkdownPreview from "@uiw/react-markdown-preview";
import "easymde/dist/easymde.min.css";
import "github-markdown-css";
import RoundButton from "@/components/ui/RoundButton";
import { postArticle } from "@/feature/articles/articles";

export default function CreatePage() {
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const [markdownValue, setMarkdownValue] = useState("");

  const articleSchema = z.object({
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
    publishDate: z.date({ message: "公開日は必須です" }),
    publishTime: z.string().min(1, { message: "公開時間は必須です" }),
    publishStatus: z.enum(["public", "private"], {
      message: "公開ステータスを選択してください",
    }),
  });

  type ArticleFormData = z.infer<typeof articleSchema>;
  // React Hook Form設定
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    trigger,
    formState: { errors, isSubmitting, isDirty, isValid },
  } = useForm<ArticleFormData>({
    resolver: zodResolver(articleSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      title: "",
      tags: [],
      body: "",
      publishDate: new Date(),
      publishTime: "",
      publishStatus: "private",
    },
  });

  const dropDwonHandler = () => {
    setIsDropDownOpen(!isDropDownOpen);
    console.log(isDropDownOpen);
  };

  const popup = () => {
    console.log("popup");
    setIsPopupOpen(true);
  };

  const publish = (data: ArticleFormData) => {
    console.log("postArticle called with data:", data);

    // handleSubmitで渡されるバリデーション済みデータを使用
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
    setIsPopupOpen(false);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex justify-between gap-4">
        <div className="text-3xl font-bold">新規作成</div>
        <RoundButton label="投稿設定" color="blue" colorStrong={500} onClick={popup} />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
          タイトル
        </label>
        <input
          {...register("title")}
          onChange={(e) => {
            register("title").onChange(e); // フィールド更新
            trigger("title"); // 手動でバリデーション実行
          }}
          type="text"
          id="first_name"
          className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
          placeholder="例：Next.jsの学習方法"
          required
        />
        {errors.title?.message && (
          <p className="text-sm text-red-500">{errors.title.message}</p>
        )}
      </div>
      <div className="py-2">
        <label
          htmlFor="tags"
          className="mb-2 block text-sm font-medium text-gray-900 dark:text-white"
        >
          タグ選択
        </label>
        <button
          id="dropdownCheckboxButton"
          data-dropdown-toggle="dropdownDefaultCheckbox"
          onClick={dropDwonHandler}
          className={clsx(
            "flex w-full items-center justify-between border border-gray-300 bg-gray-50 p-2.5 text-left dark:placeholder-gray-400",
            {
              "rounded-t-lg": isDropDownOpen,
              "rounded-lg": !isDropDownOpen,
            },
          )}
        >
          タグの選択
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        <div
          className={clsx(
            "sticky z-10 w-full rounded-b-lg border border-t-0 border-gray-300 bg-white shadow-lg",
            "dark:border-gray-600 dark:bg-gray-700",
            {
              hidden: !isDropDownOpen,
              block: isDropDownOpen,
            },
          )}
        >
          <ul className="space-y-3 p-3 text-sm text-gray-700 dark:text-gray-200">
            <li>
              <div className="flex items-center">
                <input
                  {...register("tags")}
                  id="checkbox-item-1"
                  type="checkbox"
                  value="2"
                  name="tags"
                  className="h-4 w-4 rounded-sm border-gray-300 bg-gray-100 text-blue-600 focus:ring-2 focus:ring-blue-500 dark:border-gray-500 dark:bg-gray-600 dark:ring-offset-gray-700 dark:focus:ring-blue-600 dark:focus:ring-offset-gray-700"
                />
                <label
                  htmlFor="checkbox-item-1"
                  className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                >
                  React
                </label>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <input
                  {...register("tags")}
                  id="checkbox-item-2"
                  type="checkbox"
                  value="1"
                  name="tags"
                  className="h-4 w-4 rounded-sm border-gray-300 bg-gray-100 text-blue-600 focus:ring-2 focus:ring-blue-500 dark:border-gray-500 dark:bg-gray-600 dark:ring-offset-gray-700 dark:focus:ring-blue-600 dark:focus:ring-offset-gray-700"
                />
                <label
                  htmlFor="checkbox-item-2"
                  className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                >
                  TypeScript
                </label>
              </div>
            </li>
          </ul>
        </div>
      </div>
      {errors.tags && (
        <p className="text-sm text-red-500">
          {errors.tags[0]?.message || errors.tags.message}
        </p>
      )}

      {/* 記事の入力コンポーネント */}
      <div className="flex flex-1 flex-col gap-4">
        <div className="flex flex-1 gap-4">
          <div className="flex flex-1 flex-col">
            <label className="mb-2 block p-2.5 text-sm font-medium text-gray-900 dark:text-white">
              本文入力
            </label>
            {/* <SimpleMde value={markdownValue} onChange={onChangeMarkdown} /> */}

            <textarea
              {...register("body")}
              onChange={(e) => {
                setMarkdownValue(e.target.value);
                register("body").onChange(e); // フィールド更新
                trigger("body"); // 手動でバリデーション実行
              }}
              defaultValue=""
              className="min-h-0 w-full flex-1 resize-none overflow-y-auto rounded-lg border border-gray-300 bg-gray-50 p-2.5 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            />
          </div>

          <div className="flex flex-1 flex-col">
            <label className="mb-2 block p-2.5 text-sm font-medium text-gray-900 dark:text-white">
              プレビュー
            </label>
            <div
              style={{ height: 0 }}
              className="min-h-0 w-full flex-1 overflow-y-auto rounded-lg border border-gray-300 bg-white p-2.5 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              <div className="markdown-body dark:prose-invert overflow-y-auto">
                <ReactMarkdown>
                  {markdownValue ||
                    "# 見出し1\n\n**太字のテスト**\n\n*斜体のテスト*\n\n- リスト項目1\n> 引用テスト\n\n[リンクテスト](https://example.com)"}
                </ReactMarkdown>
              </div>
              {/* <MarkdownPreview source={markdownValue} style={{ padding: 4 }} /> */}
            </div>
          </div>
        </div>
        {errors.body?.message && (
          <p className="text-sm text-red-500">{errors.body.message}</p>
        )}
      </div>
      {/* ポップアップ */}
      {isPopupOpen && (
        <div
          className="fixed top-0 left-0 z-30 flex h-full w-full items-center justify-center bg-black/75"
          onClick={() => {
            setIsPopupOpen(false);
          }}
        >
          <div
            className="items-left relative z-40 flex min-w-[300px] flex-col justify-center rounded-lg bg-white px-10 py-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* バツボタンを右上に配置 */}
            <button
              className="absolute top-2 right-2"
              onClick={() => {
                setIsPopupOpen(false);
              }}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <p className="p-6 text-center text-2xl font-bold">投稿設定</p>
            <p className="p-2 text-xl font-bold">公開日を入力してください</p>
            <div className="p-2">
              <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                日付
              </label>
              <input
                {...register("publishDate", { valueAsDate: true })}
                onChange={(e) => {
                  register("publishDate", { valueAsDate: true }).onChange(e); // フィールド更新
                  trigger("publishDate"); // 手動でバリデーション実行
                }}
                type="date"
                name="publishDate"
                id="open_time"
                className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
              />
              {errors.publishDate?.message && (
                <p className="text-sm text-red-500">
                  {errors.publishDate.message}
                </p>
              )}
            </div>
            <div className="p-2">
              <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                時間
              </label>
              <input
                {...register("publishTime")}
                onChange={(e) => {
                  register("publishTime").onChange(e); // フィールド更新
                  trigger("publishTime"); // 手動でバリデーション実行
                }}
                type="time"
                id="open_time"
                name="publishTime"
                className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
              />
              {errors.publishTime?.message && (
                <p className="text-sm text-red-500">
                  {errors.publishTime.message}
                </p>
              )}
            </div>

            <div className="p-2">
              <p className="p-2 text-xl font-bold">公開 / 非公開の設定</p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <input
                    {...register("publishStatus")}
                    value="public"
                    className="h-5 w-5 border-gray-300 text-blue-600 focus:ring-blue-500"
                    id="publish-public"
                    name="publishStatus"
                    type="radio"
                  />
                  <div className="ml-3 text-sm">
                    <label
                      className="font-medium text-gray-800"
                      htmlFor="publish-public"
                    >
                      公開
                    </label>
                    <p className="text-gray-500">記事が閲覧可能な状態です</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <input
                    {...register("publishStatus")}
                    value="private"
                    className="h-5 w-5 border-gray-300 text-blue-600 focus:ring-blue-500"
                    id="publish-private"
                    name="publishStatus"
                    type="radio"
                  />
                  <div className="ml-3 text-sm">
                    <label
                      className="font-medium text-gray-800"
                      htmlFor="publish-private"
                    >
                      非公開
                    </label>
                    <p className="text-gray-500">記事は閲覧されません</p>
                  </div>
                </div>
              </div>
            </div>
            {errors.publishStatus?.message && (
              <p className="text-sm text-red-500">
                {errors.publishStatus.message}
              </p>
            )}

            <RoundButton
              label="設定"
              margin="m-4"
              color="blue"
              colorStrong={500}
              onClick={handleSubmit(publish)}
            />
            {/* <RoundButton label="投稿" onClick={() => {setIsPopupOpen(false)}} /> */}
          </div>
        </div>
      )}
    </div>
  );
}
