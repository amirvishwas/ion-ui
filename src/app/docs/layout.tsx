import Link from "next/link";
import { Sparkles } from "lucide-react";

const components = [
  "accordion",
  "alert",
  "animated-terminal",
  "ascii-text",
  "avatar",
  "badge",
  "button",
  "dock",
  "space-background"
];

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-black">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 hidden md:block">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 mb-8">
            <Sparkles className="w-5 h-5 text-ion-500" />
            <span className="font-bold text-lg tracking-tight">Ion UI</span>
          </Link>
          
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Components
          </div>
          
          <nav className="flex flex-col gap-1.5">
            {components.map((c) => (
              <Link 
                key={c} 
                href={`/docs/components/${c}`}
                className="text-sm text-zinc-400 hover:text-white hover:bg-white/5 px-3 py-1.5 rounded-md transition-colors capitalize"
              >
                {c.replace("-", " ")}
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-8 py-12">
          {children}
        </div>
      </main>
    </div>
  );
}
