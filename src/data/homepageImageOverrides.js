import categoryBridal from '../assets/images/homepage-replacements/category-bridal.png';
import categoryPortrait from '../assets/images/homepage-replacements/category-portrait.png';
import categoryEngagement from '../assets/images/homepage-replacements/category-engagement.png';
import categoryTraditional from '../assets/images/homepage-replacements/category-traditional.png';
import categoryCustom from '../assets/images/homepage-replacements/category-custom.png';
import categoryFamily from '../assets/images/homepage-replacements/category-family.png';

import packagePremium from '../assets/images/homepage-replacements/package-premium.png';
import packageSignature from '../assets/images/homepage-replacements/package-signature.png';
import packageRoyal from '../assets/images/homepage-replacements/package-royal.png';

import journeyStep1 from '../assets/images/homepage-replacements/journey-step-1.png';
import journeyStep2 from '../assets/images/homepage-replacements/journey-step-2.png';
import journeyStep3 from '../assets/images/homepage-replacements/journey-step-3.png';
import journeyStep4 from '../assets/images/homepage-replacements/journey-step-4.png';
import journeyStep5 from '../assets/images/homepage-replacements/journey-step-5.png';

import signatureCustom from '../assets/images/homepage-replacements/signature-custom.png';
import signatureArabic from '../assets/images/homepage-replacements/signature-arabic.png';
import signaturePortrait from '../assets/images/homepage-replacements/signature-portrait.png';
import signatureStorytelling from '../assets/images/homepage-replacements/signature-storytelling.png';
import signatureTraditional from '../assets/images/homepage-replacements/signature-traditional.png';

import finalCtaBackground from '../assets/images/homepage-replacements/final-cta-bg.png';

import homeServiceBridal from '../assets/images/home-services/WhatsApp Image 2026-12-27 at 00.05.25.jpeg';
import homeServicePortrait from '../assets/images/home-services/WhatsApp Image 2026-12-27 at 00.05.26 (1).jpeg';
import homeServiceEngagement from '../assets/images/home-services/WhatsApp Image 2026-12-27 at 00.05.25 (1).jpeg';
import homeServiceTraditional from '../assets/images/home-services/WhatsApp Image 2026-12-27 at 00.05.24.jpeg';
import homeServiceFestival from '../assets/images/home-services/WhatsApp Image 2026-12-27 at 00.05.25 (2).jpeg';
import homeServiceGuest from '../assets/images/home-services/WhatsApp Image 2026-12-27 at 00.05.26.jpeg';
import homeServiceCustom from '../assets/images/home-services/WhatsApp Image 2026-12-27 at 00.05.24 (1).jpeg';

import updatedHeroBridalOne from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.38.13.jpeg';
import updatedHeroBridalTwo from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.38.13 (1).jpeg';
import updatedHeroBridalThree from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.38.11.jpeg';
import updatedHeroBridalFour from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.38.11 (1).jpeg';
import updatedHeroFloralHands from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.40.24 (2).jpeg';
import updatedHeroStoryHands from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.40.24 (1).jpeg';
import updatedHeroCoupleOne from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.38.09 (2).jpeg';
import updatedHeroCoupleTwo from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.38.11 (2).jpeg';
import updatedHeroCoupleThree from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.38.09 (1).jpeg';
import updatedHeroGroom from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.38.12 (2).jpeg';
import updatedHeroFamily from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.38.07.jpeg';
import updatedHeroGroupHands from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.38.06.jpeg';
import updatedHeroTraditional from '../assets/images/updated-hero/WhatsApp Image 2026-12-27 at 13.38.08.jpeg';

export const homepageImageOverrides = {
  celebrationCategories: {
    bridal: homeServiceBridal,
    portrait: homeServicePortrait,
    engagement: homeServiceEngagement,
    traditional: homeServiceTraditional,
    festival: homeServiceFestival,
    guest: homeServiceGuest,
    custom: homeServiceCustom,
  },
  bridalPackages: {
    'premium-bridal': updatedHeroBridalOne,
    'signature-bridal': updatedHeroBridalTwo,
    'royal-bridal': updatedHeroBridalThree,
  },
  journeySteps: {
    'divine-blessings': journeyStep1,
    'pure-henna-leaves': journeyStep2,
    'blessed-henna-blend': journeyStep3,
    'natural-dye-release': journeyStep4,
    'ready-for-beauty': journeyStep5,
  },
  signatureStyles: {
    'style-customise-design': updatedHeroStoryHands,
    'style-arabic-design': updatedHeroFloralHands,
    'style-portrait-mehndi': updatedHeroBridalFour,
    'style-storytelling-mehndi': updatedHeroBridalThree,
    'style-traditional-mehndi': updatedHeroTraditional,
  },
  occasions: {
    'bridal-celebration': updatedHeroBridalFour,
    'engagement-celebration': updatedHeroCoupleOne,
    'festival-celebration': updatedHeroGroupHands,
    'groom-celebration': updatedHeroGroom,
    'family-celebration': updatedHeroFamily,
  },
  finalCtaBackground,
};

export default homepageImageOverrides;
