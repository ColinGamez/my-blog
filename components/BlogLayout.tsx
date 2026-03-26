import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <div className="max-w-blog mx-auto px-3 py-2.5">
        <div className="flex gap-2.5 flex-col md:flex-row">
          <div className="w-full md:w-44 flex-shrink-0 order-2 md:order-1">
            <Sidebar />
          </div>
          <main className="flex-1 min-w-0 order-1 md:order-2">{children}</main>
        </div>
      </div>
      <footer className="border-t border-hatena-border bg-white mt-4">
        <div className="max-w-blog mx-auto px-3 py-2 text-center text-2xs text-hatena-muted">
          © 2024–2026 Colin
        </div>
      </footer>
    </>
  );
}
