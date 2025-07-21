"use client";

import { useState, useEffect } from "react";
import { useDebouncedCallback } from "use-debounce";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

export default function SearchSection() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const [inputValue, setInputValue] = useState(
    searchParams.get("query")?.toString() || "",
  );

  // URLパラメータが変更された時に入力値を同期
  useEffect(() => {
    setInputValue(searchParams.get("query")?.toString() || "");
  }, [searchParams]);

  const handleSearch = useDebouncedCallback((query: string) => {
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set("query", query);
    } else {
      params.delete("query");
    }
    replace(`${pathname}?${params.toString()}`);
  }, 500);

  const handleInputChange = (value: string) => {
    setInputValue(value); // 即座に画面に反映
    handleSearch(value); // デバウンスしてURL更新
  };

  const handleClear = () => {
    setInputValue("");
    handleSearch("");
  };

  return (
    <div className="mb-10 grid grid-cols-1 gap-6">
      <div className="relative rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex items-center">
          <div className="relative flex-grow">
            <input
              className="w-full rounded-md bg-gray-100 p-3 pr-12 focus:ring-2 focus:ring-purple-500 focus:outline-none"
              placeholder="記事のタイトル、タグ、内容で検索..."
              type="text"
              value={inputValue}
              onChange={(e) => {
                handleInputChange(e.target.value);
              }}
            />
            <button
              type="button"
              className="absolute inset-y-0 end-0 flex items-center pe-3"
            >
              <svg
                className="h-4 w-4 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 16 20"
              >
                <path d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
              </svg>
            </button>
            {inputValue && (
              <button
                onClick={handleClear}
                className="absolute top-1/2 right-10 -translate-y-1/2 transform text-gray-400 transition-colors hover:text-gray-600"
                title="検索をクリア"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
