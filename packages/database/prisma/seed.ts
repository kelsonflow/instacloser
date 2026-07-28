import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const organization = await prisma.organization.upsert({
    where: { slug: "moda-lisboa" },
    update: {
      onboardingCompleted: true,
      onboardedAt: new Date()
    },
    create: {
      name: "Moda Lisboa",
      slug: "moda-lisboa",
      sector: "Loja de roupa",
      country: "Portugal",
      language: "pt",
      brandTone: "friendly_sales",
      onboardingCompleted: true,
      onboardedAt: new Date(),
      description: "Loja de roupa com atendimento digital rapido e amigavel."
    }
  });

  const instagramProfile = await prisma.socialProfile.upsert({
    where: {
      id: "demo_profile_instagram_sofia"
    },
    update: {},
    create: {
      id: "demo_profile_instagram_sofia",
      organizationId: organization.id,
      platform: "instagram",
      name: "Sofia Martins",
      username: "sofia.m"
    }
  });

  const facebookProfile = await prisma.socialProfile.upsert({
    where: {
      id: "demo_profile_facebook_joao"
    },
    update: {},
    create: {
      id: "demo_profile_facebook_joao",
      organizationId: organization.id,
      platform: "facebook",
      name: "Joao Nunes",
      username: "jnunes"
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

  const conversations = [
    {
      id: "demo_conv_price",
      profileId: instagramProfile.id,
      platform: "instagram" as const,
      status: "pending_approval" as const,
      body: "Quanto custa o vestido azul?",
      intent: "price_question",
      score: 86,
      reply: "O vestido azul custa 59 EUR. Queres que te envie o link para encomenda?"
    },
    {
      id: "demo_conv_complaint",
      profileId: facebookProfile.id,
      platform: "facebook" as const,
      status: "human_required" as const,
      body: "A minha encomenda chegou danificada.",
      intent: "complaint",
      score: 28,
      reply: "Lamentamos o sucedido. Vamos encaminhar para a equipa resolver contigo."
    }
  ];

  for (const item of conversations) {
    const conversation = await prisma.conversation.upsert({
      where: { id: item.id },
      update: {},
      create: {
        id: item.id,
        organizationId: organization.id,
        socialProfileId: item.profileId,
        platform: item.platform,
        status: item.status,
        lastMessageAt: new Date()
      }
    });

    await prisma.comment.upsert({
      where: { id: `${item.id}_comment` },
      update: {},
      create: {
        id: `${item.id}_comment`,
        organizationId: organization.id,
        conversationId: conversation.id,
        socialProfileId: item.profileId,
        platform: item.platform,
        body: item.body
      }
    });

    await prisma.aIAnalysis.upsert({
      where: { id: `${item.id}_analysis` },
      update: {},
      create: {
        id: `${item.id}_analysis`,
        organizationId: organization.id,
        conversationId: conversation.id,
        agentName: "OrchestratorAgent",
        intent: item.intent,
        confidence: 0.88,
        urgency: item.intent === "complaint" ? "high" : "medium",
        sentiment: item.intent === "complaint" ? "negative" : "neutral",
        requiresHuman: true,
        output: { intent: item.intent, seeded: true }
      }
    });

    await prisma.suggestedResponse.upsert({
      where: { id: `${item.id}_suggestion` },
      update: {},
      create: {
        id: `${item.id}_suggestion`,
        organizationId: organization.id,
        conversationId: conversation.id,
        publicReply: item.reply,
        recommendedAction: item.intent === "complaint" ? "handoff_to_human" : "send_product_link",
        requiresApproval: true,
        approvalReason: "Seed MVP: envio automatico desativado por defeito.",
        confidence: 0.82,
        status: "pending_approval"
      }
    });

    await prisma.lead.upsert({
      where: { id: `${item.id}_lead` },
      update: {},
      create: {
        id: `${item.id}_lead`,
        organizationId: organization.id,
        socialProfileId: item.profileId,
        conversationId: conversation.id,
        name: item.profileId === instagramProfile.id ? "Sofia Martins" : "Joao Nunes",
        username: item.profileId === instagramProfile.id ? "sofia.m" : "jnunes",
        platform: item.platform,
        sourceType: "comment",
        sourceId: `${item.id}_comment`,
        intent: item.intent,
        interestedProduct: item.intent === "price_question" ? "Vestido Azul" : null,
        status: item.score >= 70 ? "qualified" : "new",
        score: item.score,
        lastInteractionAt: new Date()
      }
    });
  }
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
