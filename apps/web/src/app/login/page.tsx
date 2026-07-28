import { redirect } from "next/navigation";
import { Bot, LogIn } from "lucide-react";
import { Button } from "@instacloser/ui";
import { auth, signIn } from "@/auth";

export default async function LoginPage() {
  const session = await auth();
  const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

  if (session?.user) {
    redirect("/");
  }

  return (
    <main className="min-h-screen bg-background px-5 py-10">
      <section className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-md place-items-center">
        <div className="w-full rounded-lg border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">InstaCloser</h1>
              <p className="text-sm text-muted-foreground">Entrar na tua workspace</p>
            </div>
          </div>

          <div className="mt-6 grid gap-3">
            <form
              action={async () => {
                "use server";
                await signIn("google", { redirectTo: "/" });
              }}
            >
              <Button type="submit" className="w-full" variant="outline" disabled={!googleEnabled}>
                <LogIn className="h-4 w-4" />
                Entrar com Google
              </Button>
            </form>

            <form
              action={async () => {
                "use server";
                await signIn("credentials", {
                  email: "demo@instacloser.local",
                  name: "Demo User",
                  redirectTo: "/"
                });
              }}
            >
              <Button type="submit" className="w-full">
                Usar conta demo
              </Button>
            </form>
          </div>

          <p className="mt-5 text-xs leading-5 text-muted-foreground">
            O login Google fica ativo quando GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET estiverem configurados.
          </p>
        </div>
      </section>
    </main>
  );
}
