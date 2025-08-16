"use client";

import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { useArticleForm } from "./ArticleFormContext";

export default function MarkdownEditor(props: { value?: string }) {
  const [markdownValue, setMarkdownValue] = useState("");
  const {
    form: {
      register,
      formState: { errors },
      trigger,
      setValue,
    },
  } = useArticleForm();

  // propsで渡された値をフォームとmarkdownValueに設定
  useEffect(() => {
    if (props.value) {
      setMarkdownValue(props.value);
      setValue("body", props.value);
    }
  }, [props.value, setValue]);

  return (
    <>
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
              value={markdownValue}
              onChange={(e) => {
                setMarkdownValue(e.target.value);
                register("body").onChange(e); // フィールド更新
                trigger("body"); // 手動でバリデーション実行
              }}
              className="min-h-0 w-full flex-1 resize-none overflow-y-auto rounded-lg border border-gray-300 bg-gray-50 p-2.5 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            />
          </div>

          <div className="flex flex-1 flex-col">
            <label className="mb-2 block p-2.5 text-sm font-medium text-gray-900 dark:text-white">
              プレビュー
            </label>
            <div className="min-h-0 w-full flex-1 overflow-y-auto rounded-lg border border-gray-300 bg-white p-2.5 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
              <div className="markdown-body dark:prose-invert overflow-y-auto">
                <ReactMarkdown>
                  {markdownValue ||
                    "# 見出し1\n\n**太字のテスト**\n\n*斜体のテスト*\n\n- リスト項目1\n> 引用テスト\n\n[リンクテスト](https://example.com)"}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        </div>
        {errors.body?.message && (
          <p className="text-sm text-red-500">{errors.body.message}</p>
        )}
      </div>
    </>
  );
}
