"use client";
import { useState } from "react";
import clsx from "clsx";
import ReactMarkdown from "react-markdown";
import remarkGfm from 'remark-gfm';
import MarkdownPreview from '@uiw/react-markdown-preview';
import "easymde/dist/easymde.min.css";
import "github-markdown-css";


export default function CreatePage() {
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const [markdownValue, setMarkdownValue] = useState("");
  const dropDwonHandler = () => {
    setIsDropDownOpen(!isDropDownOpen);
    console.log(isDropDownOpen);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 text-3xl font-bold">新規作成</div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
          タイトル
        </label>
        <input
          type="text"
          id="first_name"
          className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
          placeholder="例：Next.jsの学習方法"
          required
        />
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

        {isDropDownOpen && (
          <div
            className={clsx(
              "sticky z-10 w-full rounded-b-lg border border-t-0 border-gray-300 bg-white shadow-lg",
              "dark:border-gray-600 dark:bg-gray-700",
            )}
          >
            <ul className="space-y-3 p-3 text-sm text-gray-700 dark:text-gray-200">
              <li>
                <div className="flex items-center">
                  <input
                    id="checkbox-item-1"
                    type="checkbox"
                    value=""
                    className="h-4 w-4 rounded-sm border-gray-300 bg-gray-100 text-blue-600 focus:ring-2 focus:ring-blue-500 dark:border-gray-500 dark:bg-gray-600 dark:ring-offset-gray-700 dark:focus:ring-blue-600 dark:focus:ring-offset-gray-700"
                  />
                  <label
                    htmlFor="checkbox-item-1"
                    className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                  >
                    Default checkbox
                  </label>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <input
                    id="checkbox-item-2"
                    type="checkbox"
                    value=""
                    className="h-4 w-4 rounded-sm border-gray-300 bg-gray-100 text-blue-600 focus:ring-2 focus:ring-blue-500 dark:border-gray-500 dark:bg-gray-600 dark:ring-offset-gray-700 dark:focus:ring-blue-600 dark:focus:ring-offset-gray-700"
                  />
                  <label
                    htmlFor="checkbox-item-2"
                    className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                  >
                    Checked state
                  </label>
                </div>
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* 記事の入力コンポーネント */}
      <div className="flex flex-1 flex-col gap-4">
        <div className="flex flex-1 gap-4">
          <div className="flex flex-1 flex-col">
            <label className="mb-2 block p-2.5 text-sm font-medium text-gray-900 dark:text-white">
              本文入力
            </label>
            {/* <SimpleMde value={markdownValue} onChange={onChangeMarkdown} /> */}

            <textarea
              defaultValue=""
              onChange={(e) => setMarkdownValue(e.target.value)}
              className="w-full flex-1 resize-none overflow-y-auto rounded-lg border border-gray-300 bg-gray-50 p-2.5 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            />
          </div>

          <div className="flex flex-1 flex-col">
            <label className="mb-2 block p-2.5 text-sm font-medium text-gray-900 dark:text-white">
              プレビュー
            </label>
            <div className="markdown-body  min-h-0 w-full flex-1 overflow-y-auto rounded-lg border border-gray-300 bg-white p-2.5 dark:border-gray-600 dark:prose-invert dark:bg-gray-700 dark:text-white">
              <ReactMarkdown>
                {markdownValue ||
                  "# 見出し1\n\n## 見出し2\n\n### 見出し3\n\n**太字のテスト**\n\n*斜体のテスト*\n\n- リスト項目1\n- リスト項目2\n\n> 引用テスト\n\n[リンクテスト](https://example.com)"}
              </ReactMarkdown>
              {/* <MarkdownPreview source={markdownValue} style={{ padding: 4 }} /> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
