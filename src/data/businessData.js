import heroBridalPrep from '../assets/images/homepage/image1.png';
import heroMehndiHands from '../assets/images/homepage/image.png';
import heroBrideMehndi from '../assets/images/homepage/image2.png';
import heroWeddingScene from '../assets/images/homepage/image3.png';

import catPortraitMehndi from '../assets/images/cat_portrait_mehndi_1791792921303.jpg';
import catBridalMehndi from '../assets/images/cat_bridal_mehndi_1791792933575.jpg';
import catTraditionalMehndi from '../assets/images/style_traditional_mehndi_1791806882051.jpg';
import catCustomMehndi from '../assets/images/style_customise_design_1791806822254.jpg';
import catEngagementMehndi from '../assets/images/cat_engagement_mehndi_1791792958245.jpg';
import catFamilyMehndi from '../assets/images/cat_family_mehndi_1791792971328.jpg';

import pkgPremiumBridal from '../assets/images/pkg_premium_bridal_1791795205223.jpg';
import pkgSignatureBridal from '../assets/images/pkg_signature_bridal_1791795218611.jpg';
import pkgRoyalBridal from '../assets/images/pkg_royal_bridal_1791795230356.jpg';

import journeyHeroIllustration from '../assets/images/homepage/Krishna’s Flute by the River.png';
import step1DivineBlessings from '../assets/images/step1_divine_blessings_1791801679244.jpg';
import step2PureHennaLeaves from '../assets/images/step2_pure_henna_leaves_1791801690645.jpg';
import step3BlessedHennaBlend from '../assets/images/step3_blessed_henna_blend_1791801707980.jpg';
import step4NaturalDyeRelease from '../assets/images/step4_natural_dye_release_1791801727858.jpg';
import step5ReadyForBeauty from '../assets/images/step5_ready_for_beauty_1791801741171.jpg';

const prefilledMessage = 'Hello Ajeet Nayak, I would like to enquire about your mehandi services and availability.';
const encodedMessage = encodeURIComponent(prefilledMessage);

/**
 * Central business configuration for Vikas Mehandi Art.
 * Single source of truth for business contact, services, and branding.
 */
export const businessData = {
  name: 'Vikas Mehandi Art',
  tagline: 'Professional Mehandi Artistry in Bahadurgarh',
  eyebrow: 'LUXURY MEHANDI ARTISTRY · BAHADURGARH',
  heroHeading: 'Stories Drawn in Henna',
  heroDescription: 'Refined bridal mehandi for celebrations that deserve to be remembered in every delicate line.',
  contact: {
    primaryPhone: '7310817906',
    secondaryPhone: '8532935131',
    whatsappInternational: '917310817906',
    whatsappUrl: `https://wa.me/917310817906?text=${encodedMessage}`,
    address: 'Main Bazaar, Old Committee Chowk, Bahadurgarh, Haryana, 124507',
    city: 'Bahadurgarh',
    state: 'Haryana',
    pinCode: '124507',
    country: 'IN',
    email: 'vikasmehandi402@gmail.com',
    instagram: 'bridalmehandiartist_',
    instagramUrl: 'https://www.instagram.com/bridalmehandiartist_?knvt=MXRoMng3N3JhYjhzeQ==',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3522.784382508609!2d76.9290419!3d28.6897083!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0947400db549%3A0x8aae0d53fc26434e!2sVikas%20Mehandi%20Art!5e1!3m2!1sen!2sin!4v1798291742665!5m2!1sen!2sin',
  },
  services: [
    'Arabian Mehndi',
    'Bombay Style Mehndi',
    'Gujarati Mehndi',
    'Marwadi Mehndi',
    'Rajasthani Mehndi',
    'Indo-Western Mehndi',
  ],
  occasions: [
    'Weddings',
    'Ceremonies',
    'Functions',
    'Special occasions',
  ],
  policies: {
    advancePayment: 'Advance amount is non-refundable.',
  },
  heroSlides: [
    {
      id: 'bridal-prep',
      image: heroBridalPrep,
      alt: 'Royal Indian bride adorned in traditional red and gold attire during mehandi preparation in Bahadurgarh',
      focalPointDesktop: 'center 40%',
      focalPointMobile: 'center 30%',
    },
    {
      id: 'mehndi-hands',
      image: heroMehndiHands,
      alt: 'Macro view of intricate bridal mehndi henna designs on hands with fine Rajasthani and Marwadi patterns',
      focalPointDesktop: 'center 45%',
      focalPointMobile: 'center 40%',
    },
    {
      id: 'bride-mehndi',
      image: heroBrideMehndi,
      alt: 'Elegant Indian bride gracefully displaying detailed bridal mehndi hand artwork in crimson wedding attire',
      focalPointDesktop: 'right 35%',
      focalPointMobile: 'center 30%',
    },
    {
      id: 'wedding-scene',
      image: heroWeddingScene,
      alt: 'Festive Indian wedding celebration and mehandi ceremony scene in Bahadurgarh with ambient heritage lighting',
      focalPointDesktop: 'center 40%',
      focalPointMobile: 'center 35%',
    },
  ],
  celebrationCategories: [
    { id: 'bridal', title: 'Bridal', image: catBridalMehndi, alt: 'Bridal Mehndi Designs', url: '/gallery#bridal' },
    { id: 'portrait', title: 'Portrait', image: catPortraitMehndi, alt: 'Portrait Mehndi Designs', url: '/gallery#portrait' },
    { id: 'engagement', title: 'Engagement', image: catEngagementMehndi, alt: 'Engagement Mehndi Designs', url: '/gallery#engagement' },
    { id: 'traditional', title: 'Traditional', image: catTraditionalMehndi, alt: 'Traditional Mehndi Designs', url: '/gallery#traditional' },
    { id: 'festival', title: 'Festival', image: catFamilyMehndi, alt: 'Festival Mehndi Designs', url: '/gallery#festival' },
    { id: 'guest', title: 'Guest', image: catFamilyMehndi, alt: 'Guest Mehndi Designs', url: '/gallery#guest' },
    { id: 'custom', title: 'Custom', image: catCustomMehndi, alt: 'Custom Mehndi Designs', url: '/gallery#custom' },
  ],
  bridalPackages: [
    {
      id: 'premium-bridal',
      name: 'Premium Bridal Package',
      image: pkgPremiumBridal,
      imageAlt: 'Indian bride in royal crimson red and gold bridal lehenga surrounded by sisters showing exquisite traditional bridal mehandi in Bahadurgarh',
      description: 'A richly detailed experience for brides who want every motif to feel personal, graceful, and unforgettable.',
      featured: false,
      badge: null,
      price: null,
      displayPrice: 'Enquire for pricing',
      currency: 'INR',
      rating: null,
      reviewCount: null,
      detailsUrl: '/bridal-packages/premium',
      whatsappMessage: 'Hello Ajeet Nayak, I would like to enquire about the Premium Bridal Package.',
      whatsappUrl: `https://wa.me/917310817906?text=${encodeURIComponent('Hello Ajeet Nayak, I would like to enquire about the Premium Bridal Package.')}`,
    },
    {
      id: 'signature-bridal',
      name: 'Signature Bridal Package',
      image: pkgSignatureBridal,
      imageAlt: 'Radiant bride in rich crimson and gold lehenga seated in heritage courtyard displaying signature fine bridal mehndi henna with bridesmaids in pastel attire',
      description: 'A balanced bridal journey where fine detail, thoughtful storytelling, and effortless elegance meet.',
      featured: true,
      badge: '✦ SIGNATURE COLLECTION',
      price: null,
      displayPrice: 'Enquire for pricing',
      currency: 'INR',
      rating: null,
      reviewCount: null,
      detailsUrl: '/bridal-packages/signature',
      whatsappMessage: 'Hello Ajeet Nayak, I would like to enquire about the Signature Bridal Package.',
      whatsappUrl: `https://wa.me/917310817906?text=${encodeURIComponent('Hello Ajeet Nayak, I would like to enquire about the Signature Bridal Package.')}`,
    },
    {
      id: 'royal-bridal',
      name: 'Royal Bridal Package',
      image: pkgRoyalBridal,
      imageAlt: 'Luxurious bridal portrait of an Indian bride in blush and champagne couture gracefully holding up hands adorned with royal bridal mehndi',
      description: 'A statement celebration finished with regal patterns, graceful coverage, and a stain made to last.',
      featured: false,
      badge: null,
      price: null,
      displayPrice: 'Enquire for pricing',
      currency: 'INR',
      rating: null,
      reviewCount: null,
      detailsUrl: '/bridal-packages/royal',
      whatsappMessage: 'Hello Ajeet Nayak, I would like to enquire about the Royal Bridal Package.',
      whatsappUrl: `https://wa.me/917310817906?text=${encodeURIComponent('Hello Ajeet Nayak, I would like to enquire about the Royal Bridal Package.')}`,
    },
  ],
  sacredJourneyData: {
    eyebrow: 'A SACRED RITUAL',
    heading: 'The Ritual Behind\nBeautiful Mehandi',
    subtitle: 'Blessed by Vrindavan,\nInspired by Barsana',
    heroIllustration: journeyHeroIllustration,
    heroAlt: 'Devotional artistic illustration of a traditional Indian woman in royal blue lehenga with braided hair adorned with flowers, surrounded by soft watercolor elements inspired by Lord Krishna, peacock feather and classical flute',
    closingStatement: 'CARRYING THE BLESSINGS OF RADHA RANI,\nVRINDAVAN & BARSANA IN EVERY CONE.',
    steps: [
      {
        id: 'divine-blessings',
        number: 1,
        title: 'Auspicious Beginnings',
        description: 'Every celebration begins with intention, warmth, and a beautifully prepared ritual made to bless the moment.',
        image: step1DivineBlessings,
        imageAlt: 'Devotional temple shrine arrangement with warm golden diya light and sacred prasadi blessings',
      },
      {
        id: 'pure-henna-leaves',
        number: 2,
        title: 'Leaves from Nature',
        description: 'Carefully selected henna leaves are dried and ground into a smooth, naturally fragrant powder.',
        image: step2PureHennaLeaves,
        imageAlt: 'Sun-dried organic henna leaves and finely ground herbal henna powder in traditional bowl',
      },
      {
        id: 'blessed-henna-blend',
        number: 3,
        title: 'The Signature Blend',
        description: 'Our powder is blended with thoughtful botanical ingredients to create a silky paste with a rich natural stain.',
        image: step3BlessedHennaBlend,
        imageAlt: 'Artisanal brass bowl with smooth freshly blended green henna paste and natural botanicals',
      },
      {
        id: 'natural-dye-release',
        number: 4,
        title: 'Colour, Unhurried',
        description: 'The prepared paste rests patiently as its colour deepens and its natural character comes alive.',
        image: step4NaturalDyeRelease,
        imageAlt: 'Handcrafted bowl of resting henna paste naturally releasing deep rich dark mahogany color',
      },
      {
        id: 'ready-for-beauty',
        number: 5,
        title: 'Ready to Tell Your Story',
        description: 'Fresh cones are filled and applied with care, turning your memories, symbols, and dreams into mehandi.',
        image: step5ReadyForBeauty,
        imageAlt: 'Rolled artisanal henna cones filled with fresh dark paste beside delicate jasmine blossoms',
      },
    ],
  },
};

export default businessData;
