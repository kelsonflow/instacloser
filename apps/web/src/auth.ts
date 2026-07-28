import NextAuth, { type NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { prisma } from "@instacloser/database";
import { z } from "zod";

const credentialsSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).default("Demo User")
});

const providers: NextAuthConfig["providers"] = [
  Credentials({
    name: "Demo",
    credentials: {
      email: { label: "Email", type: "email" },
      name: { label: "Name", type: "text" }
    },
    async authorize(credentials) {
      const parsed = credentialsSchema.safeParse(credentials);
      if (!parsed.success) {
        return null;
      }

      const user = await ensureUserAndDefaultOrganization(parsed.data.email, parsed.data.name);
      return {
        id: user.id,
        email: user.email,
        name: user.name
      };
    }
  })
];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET
    })
  );
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  session: {
    strategy: "jwt"
  },
  pages: {
    signIn: "/login"
  },
  providers,
  callbacks: {
    async signIn({ user }) {
      if (!user.email) {
        return false;
      }

      await ensureUserAndDefaultOrganization(user.email, user.name ?? user.email.split("@")[0], user.image ?? null);
      return true;
    },
    async jwt({ token, user }) {
      if (user?.email) {
        const dbUser = await prisma.user.findUnique({ where: { email: user.email } });
        token.sub = dbUser?.id ?? user.id ?? token.sub;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
      }

      return session;
    }
  }
});

async function ensureUserAndDefaultOrganization(email: string, name: string, image?: string | null) {
  const user = await prisma.user.upsert({
    where: { email },
    update: {
      name,
      image
    },
    create: {
      email,
      name,
      image
    },
    include: {
      memberships: true
    }
  });

  if (user.memberships.length > 0) {
    return user;
  }

  const organization = await prisma.organization.create({
    data: {
      name: `${name}'s Organization`,
      slug: await uniqueOrganizationSlug(name),
      language: "pt"
    }
  });

  await prisma.organizationMember.create({
    data: {
      organizationId: organization.id,
      userId: user.id,
      role: "owner"
    }
  });

  await prisma.auditLog.create({
    data: {
      organizationId: organization.id,
      userId: user.id,
      actorType: "user",
      action: "organization.created",
      entityType: "Organization",
      entityId: organization.id
    }
  });

  return user;
}

async function uniqueOrganizationSlug(name: string) {
  const base = slugify(name || "organization");
  let candidate = base;
  let suffix = 1;

  while (await prisma.organization.findUnique({ where: { slug: candidate } })) {
    suffix += 1;
    candidate = `${base}-${suffix}`;
  }

  return candidate;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}
