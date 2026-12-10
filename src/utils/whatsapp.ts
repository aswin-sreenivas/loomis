export const INSTAGRAM_URL = 'https://www.instagram.com/loomis_hampers/';

export interface CustomGiftEnquiry {
  occasion: string;
  recipientName: string;
  budgetRange: string;
  giftType: string;
  preferredColors: string;
  customMessage: string;
  additionalRequirements: string;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/?text=${encoded}`;
}

export function formatProductEnquiryMessage(params: {
  itemName: string;
  category: string;
  recipientName?: string;
  ribbonPreference?: string;
  note?: string;
}): string {
  const lines = [
    'Hello Loomis Hampers,',
    '',
    `I would like to enquire about a customized version of your sample showcase piece:`,
    `- Selection: ${params.itemName} (${params.category})`,
  ];

  if (params.recipientName?.trim()) {
    lines.push(`- Recipient Name: ${params.recipientName.trim()}`);
  }
  if (params.ribbonPreference?.trim()) {
    lines.push(`- Palette / Ribbon Preference: ${params.ribbonPreference.trim()}`);
  }
  if (params.note?.trim()) {
    lines.push(`- Personalization / Note: ${params.note.trim()}`);
  }

  lines.push('', 'Could you please share availability and custom pricing options? Thank you!');
  return lines.join('\n');
}

export function formatCustomGiftEnquiryMessage(data: CustomGiftEnquiry): string {
  return [
    'Hello Loomis Hampers,',
    '',
    'I would love to create a bespoke custom gift:',
    `- Occasion: ${data.occasion}`,
    `- Recipient Name: ${data.recipientName || 'To be shared'}`,
    `- Budget Range: ${data.budgetRange}`,
    `- Preferred Gift Type: ${data.giftType}`,
    `- Preferred Colors: ${data.preferredColors}`,
    `- Custom Card Message: ${data.customMessage ? `"${data.customMessage}"` : 'None specified yet'}`,
    `- Additional Requirements: ${data.additionalRequirements || 'None'}`,
    '',
    'Please let me know how we can bring this gift together!',
  ].join('\n');
}
