"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { useArticleForm } from "./ArticleFormContext";
import { Tag } from "@/type/type";
import { getTags } from "@/feature/articles/tags";

export default function TagSelector() {
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const [error, setError] = useState(false);
  const {
    form: {
      register,
      formState: { errors },
      watch,
    },
  } = useArticleForm();

  const [tags, setTags] = useState<Tag[] | null>(null);
  const selectedTags = watch("tags") || []; // フォームから選択されたタグを取得

  useEffect(() => {
    try {
      getTags()
        .then((resTags) => {
          console.log("edit page useEffect fetchedArticle", resTags);
          setTags(resTags);
        })
        .catch((err) => {
          setError(true);
          console.log("Error fetching tags:", err);
        });
    } catch (err) {
      setError(true);
      console.log("Error fetching tags:", err);
    }
  }, []);

  return (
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
        onClick={() => {
          setIsDropDownOpen(!isDropDownOpen);
        }}
        className={clsx(
          "flex w-full items-center justify-between border border-gray-300 bg-gray-50 p-2.5 text-left dark:placeholder-gray-400",
          {
            "rounded-t-lg": isDropDownOpen,
            "rounded-lg": !isDropDownOpen,
          },
        )}
      >
        {selectedTags.length > 0
          ? `${selectedTags.length}個のタグが選択されています`
          : "タグの選択"}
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
          {error ? (
            <li className="text-red-500">タグの取得に失敗しました</li>
          ) : (
            tags?.map((tag) => (
              <li key={tag.id}>
                <div className="flex items-center">
                  <input
                    {...register("tags")}
                    id={`checkbox-item-${tag.id}`}
                    type="checkbox"
                    value={tag.id}
                    name="tags"
                    checked={selectedTags.includes(tag.id.toString())}
                    className="h-4 w-4 rounded-sm border-gray-300 bg-gray-100 text-blue-600 focus:ring-2 focus:ring-blue-500 dark:border-gray-500 dark:bg-gray-600 dark:ring-offset-gray-700 dark:focus:ring-blue-600 dark:focus:ring-offset-gray-700"
                  />
                  <label
                    htmlFor={`checkbox-item-${tag.id}`}
                    className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                  >
                    {tag.name}
                  </label>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
      {errors.tags && (
        <p className="text-sm text-red-500">
          {errors.tags[0]?.message || errors.tags.message}
        </p>
      )}
    </div>
  );
}
