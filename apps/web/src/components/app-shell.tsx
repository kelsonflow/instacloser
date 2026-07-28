import Link from "next/link";
import { BarChart3, Bot, CheckCircle2, Inbox, Library, LogOut, Plug, Settings, Users, Workflow } from "lucide-react";
import { signOut } from "@/auth";
import { Button } from "@instacloser/ui";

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
  organizationName,
  userName,
  children
}: {
  title: string;
  subtitle?: string;
  organizationName?: string;
  userName?: string | null;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b bg-white lg:min-h-screen lg:border-b-0 lg:border-r">
        <div className="flex h-16 items-center gap-2 border-b px-5">
          <Bot className="h-6 w-6 text-primary" />
          <div className="min-w-0">
            <span className="block text-lg font-semibold leading-5">InstaCloser</span>
            {organizationName ? <span className="block truncate text-xs text-muted-foreground">{organizationName}</span> : null}
          </div>
        </div>
        <nav className="flex gap-1 overflow-x-auto p-3 lg:block">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href as never}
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
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold tracking-normal">{title}</h1>
              {subtitle ? <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p> : null}
            </div>
            <div className="flex items-center gap-3">
              {userName ? <span className="text-sm text-muted-foreground">{userName}</span> : null}
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/login" });
                }}
              >
                <Button type="submit" variant="ghost">
                  <LogOut className="h-4 w-4" />
                  Sair
                </Button>
              </form>
            </div>
          </div>
        </header>
        <div className="grid gap-6 p-5">{children}</div>
      </main>
    </div>
  );
}
