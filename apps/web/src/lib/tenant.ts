import { redirect } from "next/navigation";
import { prisma } from "@instacloser/database";
import { auth } from "@/auth";

export async function getCurrentTenant(options: { allowIncompleteOnboarding?: boolean } = {}) {
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      memberships: {
        include: {
          organization: true
        },
        orderBy: {
          createdAt: "asc"
        }
      }
    }
  });

  if (!user) {
    redirect("/login");
  }

  const membership = user.memberships[0];

  if (!membership) {
    redirect("/login");
  }

  if (!membership.organization.onboardingCompleted && !options.allowIncompleteOnboarding) {
    redirect("/onboarding");
  }

  return {
    user,
    membership,
    organization: membership.organization
  };
}
