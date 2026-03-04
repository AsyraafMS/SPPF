import { cookies } from "next/headers";
import { logout } from "@/app/actions/auth";

export default async function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8 max-w-5xl">
          <div className="flex items-center gap-2 font-bold tracking-tight text-lg">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" /></svg>
            </div>
            SPPF Tracker
          </div>
          {token && (
            <form action={logout}>
              <button type="submit" className="text-sm font-medium hover:underline underline-offset-4 text-neutral-600 dark:text-neutral-400">
                Logout
              </button>
            </form>
          )}
        </div>
      </header>

      <div className="py-6">
        {children}
      </div>
    </>
  );
}
