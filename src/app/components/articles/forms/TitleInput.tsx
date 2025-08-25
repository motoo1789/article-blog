"use client";

import { useEffect } from "react";
import { useArticleForm } from "./ArticleFormContext";

export default function TitleInput(props: { value: string | undefined }) {
  const {
    form: {
      register,
      formState: { errors },
      trigger,
      setValue,
      watch,
    },
  } = useArticleForm();

  // propsの値が変更されたときにフォームの値を更新
  useEffect(() => {
    if (props.value && props.value !== "") {
      setValue("title", props.value);
    }
  }, [props.value, setValue]);

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
        タイトル
      </label>
      <input
        {...register("title")}
        onChange={(e) => {
          register("title").onChange(e);
          trigger("title");
        }}
        type="text"
        className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
        placeholder="例：Next.jsの学習方法"
      />
      {errors.title?.message && (
        <p className="text-sm text-red-500">{errors.title.message}</p>
      )}
    </div>
  );
}
