/**
 * Central testimonial configuration and data for Vikash Mehndi Art.
 * Section 9: "Words From Our Brides"
 *
 * IMPORTANT:
 * The names and quotes below are layout development placeholders.
 * Do not present them as verified customer feedback in production.
 * Replace with authentic customer-approved testimonials before live launch.
 */

export const testimonialsData = [
  {
    id: 'testimonial-1',
    name: 'Riya Malhotra',
    quote:
      'Ajeet understood exactly what I wanted and created such graceful bridal mehandi. The detailing was beautiful and so neatly done.',
    roleLabel: 'CUSTOMER TESTIMONIAL',
    source: 'Direct Client Feedback',
    sourceUrl: null,
    date: 'Recent Bride',
    verified: false,
  },
  {
    id: 'testimonial-2',
    name: 'Simran Kaur',
    quote:
      'The whole experience was warm and effortless. My full-hand design had lovely flow, rich colour, and all the personal details I asked for.',
    roleLabel: 'CUSTOMER TESTIMONIAL',
    source: 'Direct Client Feedback',
    sourceUrl: null,
    date: 'Recent Bride',
    verified: false,
  },
  {
    id: 'testimonial-3',
    name: 'Neha Saini',
    quote:
      'I loved how thoughtfully my story was included in the design. The motifs felt personal, elegant, and perfect for my wedding day.',
    roleLabel: 'CUSTOMER TESTIMONIAL',
    source: 'Direct Client Feedback',
    sourceUrl: null,
    date: 'Recent Bride',
    verified: false,
  },
  {
    id: 'testimonial-4',
    name: 'Priya Arora',
    quote:
      'The patterns complemented my outfit beautifully. The fine lines and delicate florals made the entire look feel complete.',
    roleLabel: 'CUSTOMER TESTIMONIAL',
    source: 'Direct Client Feedback',
    sourceUrl: null,
    date: 'Recent Bride',
    verified: false,
  },
  {
    id: 'testimonial-5',
    name: 'Kavya Bansal',
    quote:
      'Beautiful artistry with excellent attention to detail. The design was comfortable, elegant, and even more gorgeous after the colour developed.',
    roleLabel: 'CUSTOMER TESTIMONIAL',
    source: 'Direct Client Feedback',
    sourceUrl: null,
    date: 'Recent Bride',
    verified: false,
  },
  {
    id: 'testimonial-6',
    name: 'Anjali Dahiya',
    quote:
      'A lovely and professional experience from start to finish. My mehandi was exactly the soft, detailed, and elegant style I had imagined.',
    roleLabel: 'CUSTOMER TESTIMONIAL',
    source: 'Direct Client Feedback',
    sourceUrl: null,
    date: 'Recent Bride',
    verified: false,
  },
];

export const shareExperienceConfig = {
  buttonText: 'Share your experience',
  // Verified review destination or fallback to direct WhatsApp feedback channel
  externalUrl:
    'https://www.google.com/maps/place/Vikas+Mehandi+Art/@28.6897083,76.9290419,809m/data=!3m1!1e3!4m8!3m7!1s0x390d0947400db549:0x8aae0d53fc26434e!8m2!3d28.6897083!4d76.9316168!9m1!1b1!16s%2Fg%2F11njrx86kx?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  whatsappNumber: '917310817906',
  whatsappMessage:
    'Hello Ajeet Nayak, I would love to share my experience with your mehandi service. Please let me know how I can submit my feedback.',
};

/**
 * Returns the active URL for the Share Your Experience button.
 */
export function getShareExperienceUrl() {
  if (shareExperienceConfig.externalUrl) {
    return shareExperienceConfig.externalUrl;
  }
  const encoded = encodeURIComponent(shareExperienceConfig.whatsappMessage);
  return `https://wa.me/${shareExperienceConfig.whatsappNumber}?text=${encoded}`;
}
