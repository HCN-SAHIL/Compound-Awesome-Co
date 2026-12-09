import { formatPaise } from '@/data/catalog';

export interface WhatsAppOrderItem {
  name: string;
  sku: string;
  slug: string;
  finish: string;
  quantity: number;
  unitPricePaise: number;
}

export interface WhatsAppCommissionDetails {
  name: string;
  email: string;
  phone: string;
  category: string;
  material: string;
  finish: string;
  dimensions?: string;
  notes?: string;
  fileName?: string;
}

const DEFAULT_WHATSAPP_NUMBER = '917738260440';

function getWhatsAppNumber(): string {
  const configuredNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '');
  return configuredNumber && configuredNumber.length >= 10
    ? configuredNumber
    : DEFAULT_WHATSAPP_NUMBER;
}

export function createWhatsAppContactLink(message?: string): string {
  const text = message ?? 'Hello Compound Awesome Co.! I would like to enquire about a piece on your workbench.';
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(text)}`;
}

export function createWhatsAppOrderLink(items: WhatsAppOrderItem[]): string {
  const phoneNumber = getWhatsAppNumber();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');

  const itemDetails = items.map((item, index) => {
    return [
      `${index + 1}. ${item.name}`,
      `SKU: ${item.sku}`,
      `Option: ${item.finish}`,
      `Quantity: ${item.quantity}`,
      `Unit price: ${formatPaise(item.unitPricePaise)}`,
      `Item total: ${formatPaise(item.unitPricePaise * item.quantity)}`,
      siteUrl ? `Product page: ${siteUrl}/shop/${item.slug}` : `Product slug: ${item.slug}`,
    ].join('\n');
  });

  const subtotalPaise = items.reduce(
    (total, item) => total + item.unitPricePaise * item.quantity,
    0,
  );
  const message = [
    'Hello Compound Awesome Co.! I would like to order:',
    '',
    ...itemDetails,
    '',
    `Merchandise subtotal: ${formatPaise(subtotalPaise)}`,
    'Please confirm availability, shipping, and the final total. I will arrange payment directly with you.',
  ].join('\n');

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export function createWhatsAppCommissionLink(details: WhatsAppCommissionDetails): string {
  const phoneNumber = getWhatsAppNumber();
  const lines = [
    'Hello Compound Awesome Co.! New Custom Commission Request:',
    `Name: ${details.name || 'Collector'}`,
    `Phone: ${details.phone || 'N/A'}`,
    `Email: ${details.email || 'N/A'}`,
    `Project Type: ${details.category}`,
    `Material: ${details.material}`,
    `Finish: ${details.finish}`,
    details.dimensions ? `Dimensions: ${details.dimensions}` : '',
    details.fileName ? `Reference File: ${details.fileName}` : '',
    details.notes ? `Notes: ${details.notes}` : '',
  ].filter(Boolean);

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
