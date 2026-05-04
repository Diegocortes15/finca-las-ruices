export interface WhatsAppLinkInput {
  number: string;
  message?: string;
}

export function buildWhatsAppUrl({ number, message }: WhatsAppLinkInput): string {
  const sanitized = number.replace(/\D/g, '');
  const base = `https://wa.me/${sanitized}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
