import Header from "@/components/header/header";
import ArticlesPage from "./page";

export default function Layout({ children }: { children: React.ReactNode }) {  
  return (    
    <div className="mx-auto min-h-screen bg-white max-w-7xl">
      <Header />
      <div className="flex-grow p-6 md:overflow-y-auto md:p-12">{children}</div>   
      
    </div> 
  );
}