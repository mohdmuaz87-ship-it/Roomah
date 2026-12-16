/** Public WhatsApp business number — digits only, country code included. */
export const WHATSAPP_DIGITS = (
  process.env.NEXT_PUBLIC_WHATSAPP || "60176048406"
).replace(/\D/g, "");

export const whatsappHref = `https://wa.me/${WHATSAPP_DIGITS}`;

export const whatsappLabel = "WhatsApp Roomah";
