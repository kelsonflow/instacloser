import type { SocialPlatform } from "@instacloser/shared";

export const mockMetrics = [
  { label: "Comentarios recebidos", value: "842", trend: "+18%" },
  { label: "Mensagens recebidas", value: "317", trend: "+9%" },
  { label: "Leads identificados", value: "126", trend: "+24%" },
  { label: "Respostas pendentes", value: "14", trend: "-6%" },
  { label: "Automaticas enviadas", value: "203", trend: "+11%" },
  { label: "Taxa de resposta", value: "91%", trend: "+4%" },
  { label: "Tempo medio", value: "7 min", trend: "-13%" },
  { label: "Leads convertidos", value: "38", trend: "+15%" }
];

export const mockConversations: Array<{
  id: string;
  name: string;
  username: string;
  platform: SocialPlatform;
  message: string;
  intent: string;
  sentiment: "positive" | "neutral" | "negative";
  leadScore: number;
  status: string;
  suggestedReply: string;
  date: string;
}> = [
  {
    id: "conv_1",
    name: "Sofia Martins",
    username: "sofia.m",
    platform: "instagram",
    message: "Quanto custa o vestido azul?",
    intent: "price_question",
    sentiment: "positive",
    leadScore: 84,
    status: "pending_approval",
    suggestedReply: "O vestido azul custa 59 EUR. Queres que te envie o link para encomenda?",
    date: "2026-07-27T11:23:00Z"
  },
  {
    id: "conv_2",
    name: "Rita Costa",
    username: "ritacosta",
    platform: "instagram",
    message: "Ainda tem tamanho M?",
    intent: "stock_question",
    sentiment: "neutral",
    leadScore: 79,
    status: "suggested",
    suggestedReply: "Sim, ainda temos tamanho M disponivel.",
    date: "2026-07-27T10:02:00Z"
  },
  {
    id: "conv_3",
    name: "Joao Nunes",
    username: "jnunes",
    platform: "facebook",
    message: "A minha encomenda chegou danificada.",
    intent: "complaint",
    sentiment: "negative",
    leadScore: 42,
    status: "human_required",
    suggestedReply: "Lamentamos o sucedido. Vamos encaminhar para a equipa resolver contigo.",
    date: "2026-07-27T09:41:00Z"
  },
  {
    id: "conv_4",
    name: "Carla Reis",
    username: "carlareis",
    platform: "facebook",
    message: "Fazem entregas para Sintra?",
    intent: "delivery_question",
    sentiment: "neutral",
    leadScore: 66,
    status: "suggested",
    suggestedReply: "Sim, fazemos entregas em Portugal Continental em 1 a 3 dias uteis.",
    date: "2026-07-26T17:20:00Z"
  },
  {
    id: "conv_5",
    name: "Ana Lopes",
    username: "analopes",
    platform: "instagram",
    message: "Adorei esta colecao!",
    intent: "compliment",
    sentiment: "positive",
    leadScore: 35,
    status: "resolved",
    suggestedReply: "Muito obrigada, Ana. Ficamos felizes que tenhas gostado.",
    date: "2026-07-26T15:10:00Z"
  }
];

export const mockKnowledgeEntries = [
  { title: "Entregas", category: "faq", content: "Entregas em Portugal Continental entre 1 e 3 dias uteis.", active: true },
  { title: "Devolucoes", category: "policy", content: "Aceitamos devolucoes ate 14 dias apos a entrega.", active: true },
  { title: "Vestido Azul", category: "product", content: "Preco 59 EUR. Tamanhos S, M e L. Stock atual: S=2, M=4, L=0.", active: true }
];
