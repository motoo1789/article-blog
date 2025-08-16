"use client";

import { useEffect } from "react";
import RoundButton from "@/components/ui/RoundButton";
import { useArticleForm } from "./ArticleFormContext";

interface PublishSettingsModalProps {
  publishDate: Date | undefined;
  publishTime: string | undefined;
  publishStatus: "public" | "private";
  isOpen: boolean;
  onClose: () => void;
}

export default function PublishSettingsModal({
  publishDate,
  publishTime,
  publishStatus,
  isOpen,
  onClose,
}: PublishSettingsModalProps) {
  const {
    form: {
      register,
      formState: { errors },
      trigger,
      handleSubmit,
      setValue,
    },
    onSubmit,
  } = useArticleForm();

  // publishDateがunefinedでなければ公開日時の値を作る
  const defaultPublishDate = publishDate || new Date();
  const prevDate = defaultPublishDate.toISOString().split("T")[0];

  // publishTimeがあればそれを使用、なければdefaultPublishDateから時間を取得
  const prevDateTime =
    publishTime ||
    defaultPublishDate.toISOString().split("T")[1].substring(0, 5); // HH:MM形式に変換

  // propsで渡された値をフォームの初期値として設定
  useEffect(() => {
    setValue("publishDate", prevDate);
    setValue("publishTime", prevDateTime);
    setValue("publishStatus", publishStatus);
  }, [setValue, prevDate, prevDateTime, publishStatus]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed top-0 left-0 z-30 flex h-full w-full items-center justify-center bg-black/75"
      onClick={onClose}
    >
      <div
        className="items-left relative z-40 flex min-w-[300px] flex-col justify-center rounded-lg bg-white px-10 py-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="absolute top-2 right-2" onClick={onClose}>
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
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

        <div className="p-2">
          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
            公開日
          </label>
          <input
            {...register("publishDate")}
            onChange={(e) => {
              register("publishDate").onChange(e);
              trigger("publishDate");
            }}
            type="date"
            className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500"
            value={prevDate}
          />
          {errors.publishDate?.message && (
            <p className="text-sm text-red-500">{errors.publishDate.message}</p>
          )}
        </div>

        <div className="p-2">
          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
            公開時間
          </label>
          <input
            {...register("publishTime")}
            onChange={(e) => {
              register("publishTime").onChange(e);
              trigger("publishTime");
            }}
            type="time"
            className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500"
            value={prevDateTime}
          />
          {errors.publishTime?.message && (
            <p className="text-sm text-red-500">{errors.publishTime.message}</p>
          )}
        </div>

        <div className="p-2">
          <p className="p-2 text-xl font-bold">公開設定</p>
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                {...register("publishStatus")}
                value="public"
                className="h-5 w-5 border-gray-300 text-blue-600 focus:ring-blue-500"
                id="publish-public"
                type="radio"
                checked={publishStatus === "public"}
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
                type="radio"
                checked={publishStatus === "private"}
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
          <p className="text-sm text-red-500">{errors.publishStatus.message}</p>
        )}

        <RoundButton
          label="投稿"
          margin="m-4"
          color="blue"
          colorStrong={500}
          onClick={handleSubmit((data) => {
            onSubmit(data);
            onClose();
          })}
        />
      </div>
    </div>
  );
}
