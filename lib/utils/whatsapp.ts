// ============================================
// 📱 WHATSAPP UTILITIES
// ============================================

interface WhatsAppMessage {
  phone: string;
  message: string;
}

/**
 * Genera un enlace de WhatsApp con mensaje pre-llenado
 */
export function generateWhatsAppLink({ phone, message }: WhatsAppMessage): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

/**
 * Genera mensaje de cotización formateado
 */
export function generateQuoteMessage(data: {
  productName: string;
  productSlug: string;
  name: string;
  email: string;
  phone: string;
  usage: string;
  budget: string;
  message: string;
}): string {
  return `🔥 *NUEVA COTIZACIÓN - SnS Grills Mérida*

📦 *Producto:* ${data.productName}
🔗 Slug: ${data.productSlug}

👤 *Datos del Cliente:*
• Nombre: ${data.name}
• Email: ${data.email}
• Teléfono: ${data.phone}

🎯 *Información de Uso:*
• Uso: ${data.usage}
• Presupuesto: ${data.budget}

💬 *Mensaje:*
${data.message || 'Sin mensaje adicional'}

---
Enviado desde snsgrillsmerida.com`;
}

/**
 * Número de WhatsApp del negocio (configurable)
 */
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5219991234567';