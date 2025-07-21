import ArticleCard from "../components/articles/ArticleCard"

export default function ArticlesPage() {


  return (
    <>
      <div className="mb-4 text-3xl font-bold">記事一覧</div>
      {/* 検索フォーム */}
      <div className="mb-10 grid grid-cols-1 gap-6">
        <div className="relative rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center">
            <div className="relative flex-grow">
              <input
                className="w-full rounded-md bg-gray-100 p-3 pr-12 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                placeholder="記事のタイトル、タグ、内容で検索..."
                type="text"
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
                  <path
                    d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                  />
                </svg>
              </button>
              {/* {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  title="検索をクリア"
                >
                  ✕
                </button>
              )} */}
            </div>

            {/* {(query || selectedTags.length > 0) && (
              <button
                className="ml-2 px-3 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors text-sm"
                title="すべてのフィルターをクリア"
              >
                クリア
              </button>
            )} */}
          </div>

          {/* 検索状態の表示 */}
          {/* {(query || selectedTags.length > 0) && (
            <div className="flex flex-wrap items-center gap-2 mb-3 p-2 bg-gray-50 rounded-md">
              <span className="text-sm text-gray-600">アクティブなフィルター:</span>
              
              {query && (
                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                  検索: "{query}"
                </span>
              )}
              
              {selectedTags.map((tag) => (
                <span
                  key={tag}
                  className={`px-3 py-1 rounded-full text-sm font-medium flex items-center text-white ${getTagColor(tag)}`}
                >
                  {tag}
                  <button
                    onClick={() => removeTag(tag)}
                    className="ml-1 hover:bg-black hover:bg-opacity-20 rounded-full p-0.5 focus:outline-none focus:bg-black focus:bg-opacity-20"
                    title={`${tag}タグを削除`}
                    aria-label={`${tag}タグを削除`}
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          )} */}
        </div>
      </div>
      {/* 検索フォーム */}
      {/* 記事カード */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
        {/* 記事カード */}
        <ArticleCard />

        <div className="min-h-[200px] rounded-sm shadow-sm">
          <div className="flex h-45 items-center justify-center bg-neutral-50">
            <div className="flex h-30 w-30 items-center justify-center rounded-full bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24"> {/* Icon from Simple Icons by Simple Icons Collaborators - https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md */ }
                <path fill="currentColor" d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75q.918 0 1.627.111a6.4 6.4 0 0 1 1.306.34v2.458a4 4 0 0 0-.643-.361a5 5 0 0 0-.717-.26a5.5 5.5 0 0 0-1.426-.2q-.45 0-.819.086a2.1 2.1 0 0 0-.623.242q-.254.156-.393.374a.9.9 0 0 0-.14.49q0 .294.156.529q.156.234.443.444c.287.21.423.276.696.41q.41.203.926.416q.705.296 1.266.628q.561.333.963.753q.402.418.614.957q.213.538.214 1.253q0 .986-.373 1.656a3 3 0 0 1-1.012 1.085a4.4 4.4 0 0 1-1.487.596q-.85.18-1.79.18a10 10 0 0 1-1.84-.164a5.5 5.5 0 0 1-1.512-.493v-2.63a5.03 5.03 0 0 0 3.237 1.2q.5 0 .872-.09q.373-.09.623-.25q.249-.162.373-.38a1.02 1.02 0 0 0-.074-1.089a2.1 2.1 0 0 0-.537-.5a5.6 5.6 0 0 0-.807-.444a28 28 0 0 0-1.007-.436q-1.377-.575-2.053-1.405t-.676-2.005q0-.92.369-1.582q.368-.662 1.004-1.089a4.5 4.5 0 0 1 1.47-.629a7.5 7.5 0 0 1 1.77-.201m-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" />
              </svg>
            </div>
          </div>
          <div className="p-4">
            <p className="pb-2">俺が考えたTSの最強勉強方法</p>
            <div className="flex flex-wrap gap-2">
              <p className="rounded-full bg-amber-100 px-2 py-1 text-sm font-black">
                タグ1
              </p>
              <p className="rounded-full bg-blue-100 px-2 py-1 text-sm font-black">
                タグ2
              </p>
            </div>
          </div>
        </div>
        <div>test3</div>
      </div>
    </>
  );
}
