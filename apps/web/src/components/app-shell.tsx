import Link from "next/link";
import { BarChart3, Bot, CheckCircle2, Inbox, Library, Plug, Settings, Users, Workflow } from "lucide-react";

const navigation = [
  { href: "/", label: "Dashboard", icon: BarChart3 },
  { href: "/inbox", label: "Inbox", icon: Inbox },
  { href: "/approvals", label: "Aprovacoes", icon: CheckCircle2 },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/knowledge", label: "Base", icon: Library },
  { href: "/integrations", label: "Integracoes", icon: Plug },
  { href: "/automation", label: "Automacao", icon: Workflow },
  { href: "/settings", label: "Definicoes", icon: Settings }
];

export function AppShell({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b bg-white lg:min-h-screen lg:border-b-0 lg:border-r">
        <div className="flex h-16 items-center gap-2 border-b px-5">
          <Bot className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold">InstaCloser</span>
        </div>
        <nav className="flex gap-1 overflow-x-auto p-3 lg:block">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-w-fit items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="min-w-0">
        <header className="border-b bg-white px-5 py-5">
          <h1 className="text-2xl font-semibold tracking-normal">{title}</h1>
          {subtitle ? <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p> : null}
        </header>
        <div className="grid gap-6 p-5">{children}</div>
      </main>
    </div>
  );
}
