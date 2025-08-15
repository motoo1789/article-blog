"use client";
import Link from "next/link";
import RoundButton from "../ui/RoundButton";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  const handleCreate = () => {
    router.push("/articles/create");
  }

  return (
    <>
      <header className="sticky top-0 right-0 left-0 z-20 flex w-full items-center justify-between border-b-2 bg-white px-4 py-6">
        <Link href={"/articles"}>
          <div className="text-3xl font-bold text-gray-800">Motoos Articles</div>
        </Link>
        <div className="flex items-center gap-4"> 
          <RoundButton label="新規作成" color="blue" colorStrong={500} onClick={() => { router.push("/articles/create")}} />
          <div className="">
            <svg
              className="h-10 w-10 text-gray-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
        </div>
      </header>
    </>
  );
}
