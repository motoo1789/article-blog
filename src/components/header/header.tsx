export default function Header() {
  return (
    <>
      <header className="sticky flex items-center justify-between top-0 left-0 right-0 z-50 py-6 px-4 w-full border-b-2 bg-white">
        <div className="text-gray-800 text-3xl font-bold">Motoos Articles</div>
        <div className="">
          <svg
            className="h-10 w-10 text-gray-600"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>

        </div>
      </header>
    </>
  );
}
