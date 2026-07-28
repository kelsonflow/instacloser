import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const organization = await prisma.organization.upsert({
    where: { slug: "moda-lisboa" },
    update: {},
    create: {
      name: "Moda Lisboa",
      slug: "moda-lisboa",
      sector: "Loja de roupa",
      country: "Portugal",
      language: "pt",
      brandTone: "friendly_sales",
      description: "Loja de roupa com atendimento digital rapido e amigavel."
    }
  });

  await prisma.product.createMany({
    data: [
      {
        organizationId: organization.id,
        name: "Vestido Azul",
        priceCents: 5900,
        currency: "EUR",
        description: "Vestido azul disponivel nos tamanhos S, M e L."
      },
      {
        organizationId: organization.id,
        name: "Casaco Bege",
        priceCents: 8900,
        currency: "EUR",
        description: "Casaco bege disponivel nos tamanhos M e L."
      }
    ],
    skipDuplicates: true
  });

  const products = await prisma.product.findMany({
    where: { organizationId: organization.id }
  });

  const vestido = products.find((product) => product.name === "Vestido Azul");
  const casaco = products.find((product) => product.name === "Casaco Bege");

  if (vestido) {
    await prisma.productVariant.createMany({
      data: [
        { productId: vestido.id, name: "S", stock: 2 },
        { productId: vestido.id, name: "M", stock: 4 },
        { productId: vestido.id, name: "L", stock: 0 }
      ],
      skipDuplicates: true
    });
  }

  if (casaco) {
    await prisma.productVariant.createMany({
      data: [
        { productId: casaco.id, name: "M", stock: 1 },
        { productId: casaco.id, name: "L", stock: 3 }
      ],
      skipDuplicates: true
    });
  }

  await prisma.knowledgeBaseEntry.createMany({
    data: [
      {
        organizationId: organization.id,
        title: "Fazem entregas?",
        category: "faq",
        content: "Sim, fazemos entregas em Portugal Continental.",
        source: "seed"
      },
      {
        organizationId: organization.id,
        title: "Prazo de entrega",
        category: "faq",
        content: "O prazo de entrega e entre 1 e 3 dias uteis.",
        source: "seed"
      },
      {
        organizationId: organization.id,
        title: "Devolucoes",
        category: "policy",
        content: "Aceitamos devolucoes ate 14 dias apos a entrega.",
        source: "seed"
      }
    ],
    skipDuplicates: true
  });

  await prisma.automationRule.createMany({
    data: [
      {
        organizationId: organization.id,
        name: "Apenas sugerir respostas por defeito",
        trigger: "response.generated",
        action: "require_approval",
        enabled: true
      },
      {
        organizationId: organization.id,
        name: "Criar leads automaticamente",
        trigger: "lead.detected",
        action: "create_or_update_lead",
        enabled: true
      }
    ],
    skipDuplicates: true
  });
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
