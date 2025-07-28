import Header from "@/components/header/header";
import ArticlesPage from "./page";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex h-screen max-w-7xl flex-col bg-white">
      <Header />
      <div className="flex-1 p-6 md:overflow-y-auto md:px-12 md:py-8">{children}</div>
    </div>
  );
}
