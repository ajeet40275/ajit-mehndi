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

export const homepageImageOverrides = {
  celebrationCategories: {
    bridal: categoryBridal,
    portrait: categoryPortrait,
    engagement: categoryEngagement,
    traditional: categoryTraditional,
    festival: categoryFamily,
    guest: categoryFamily,
    custom: categoryCustom,
  },
  bridalPackages: {
    'premium-bridal': packagePremium,
    'signature-bridal': packageSignature,
    'royal-bridal': packageRoyal,
  },
  journeySteps: {
    'divine-blessings': journeyStep1,
    'pure-henna-leaves': journeyStep2,
    'blessed-henna-blend': journeyStep3,
    'natural-dye-release': journeyStep4,
    'ready-for-beauty': journeyStep5,
  },
  signatureStyles: {
    'style-customise-design': signatureCustom,
    'style-arabic-design': signatureArabic,
    'style-portrait-mehndi': signaturePortrait,
    'style-storytelling-mehndi': signatureStorytelling,
    'style-traditional-mehndi': signatureTraditional,
  },
  occasions: {
    'bridal-celebration': categoryBridal,
    'engagement-celebration': categoryEngagement,
    'festival-celebration': categoryPortrait,
    'groom-celebration': categoryFamily,
    'family-celebration': categoryFamily,
  },
  finalCtaBackground,
};

export default homepageImageOverrides;
