import { redirect } from "next/navigation";

export default function Home() {

  // リダイレクト専用
  redirect("/game")

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">

    </div>
  );
}
