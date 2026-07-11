// lib/ai/groq.ts
import Groq from 'groq-sdk';
import { prisma } from '@/lib/prisma'; // Asumiendo que tienes este cliente exportado
import { SIR_LOIN_SYSTEM_PROMPT } from './prompts/bbq-expert';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface AgentResponse {
  text: string;
  actions: {
    type: 'SHOW_PRODUCTS' | 'SEND_LINK' | 'NONE';
    payload?: string;
  }[];
}

export async function chatWithSirLoin(
  customerId: string,
  userMessage: string
): Promise<AgentResponse> {
  // 1. Obtener historial reciente (últimos 10 mensajes)
  const history = await prisma.chat.findMany({
    where: { customerId },
    orderBy: { timestamp: 'desc' },
    take: 10,
  });

  const messages: ChatMessage[] = [
    { role: 'system', content: SIR_LOIN_SYSTEM_PROMPT },
    ...history.reverse().map((m) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    })),
    { role: 'user', content: userMessage },
  ];

  // 2. Llamar a Groq
  const completion = await groq.chat.completions.create({
    messages,
    model: 'llama-3.3-70b-versatile',
    temperature: 0.8,
    max_tokens: 400,
  });

  const rawText = completion.choices[0]?.message?.content || '';

  // 3. Parsear acciones (tags [[...]])
  const actions: AgentResponse['actions'] = [];
  const cleanText = rawText.replace(/\[\[(.*?)\]\]/g, (_, tagContent) => {
    if (tagContent.startsWith('SHOW_PRODUCTS:')) {
      actions.push({
        type: 'SHOW_PRODUCTS',
        payload: tagContent.split(':')[1],
      });
    } else if (tagContent.startsWith('SEND_LINK:')) {
      actions.push({
        type: 'SEND_LINK',
        payload: tagContent.split(':')[1],
      });
    }
    return ''; // Remover el tag del texto visible
  }).trim();

  // 4. Persistir en DB
  await prisma.chat.createMany({
    data: [
      { customerId, role: 'user', content: userMessage },
      {
        customerId,
        role: 'assistant',
        content: cleanText,
        metadata: { actions, rawResponse: rawText },
      },
    ],
  });

  return { text: cleanText, actions };
}