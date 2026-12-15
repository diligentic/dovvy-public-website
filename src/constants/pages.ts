export type PageDetails = {
  title: string;
  heading: string;
  description: string;
  eyebrow: string;
  cta?: { heading: string; text: string; note: string };
};

export const PAGES: Record<string, PageDetails> = {
  'how-it-works': {
    title: 'How Our Business Card Scanner Works',
    heading: 'From business card to follow-up.',
    description:
      'See how to scan a business card, review and save contact details, sync to Google Sheets, and prepare a follow-up draft.',
    eyebrow: 'THE DOVVY WORKFLOW',
    cta: {
      heading: 'Ready to try it on your own cards?',
      text: 'Scan one card and see the follow-up draft before you decide anything.',
      note: '10 free scans. No credit card required.',
    },
  },
  pricing: {
    title: 'Business Card Scanner Pricing',
    heading: 'Simple pricing for better networking follow-up.',
    description:
      'Compare Dovvy’s Free and Pro plans, scan and draft allowances, batch scanning, and pricing in Canadian dollars.',
    eyebrow: 'MORE CONNECTIONS. LESS COMPLICATION.',
    cta: {
      heading: 'Start free. Upgrade when you need more.',
      text: 'Try the Free plan with 10 scans and 20 drafts before you pay anything.',
      note: 'Pro is C$14.99 per month plus applicable taxes.',
    },
  },
  'your-data': {
    title: 'How Dovvy Handles Your Contact and Google Data',
    heading: 'Your connections. Your control.',
    description:
      'A clear look at your contact data, Google connections, and the decisions that stay with you.',
    eyebrow: 'TRUST STARTS WITH CLARITY',
    cta: {
      heading: 'Comfortable with how your data is handled?',
      text: 'Start free and keep every decision about your contacts and your email with you.',
      note: 'Card photos are not retained after review.',
    },
  },
  about: {
    title: 'About Our Business Card Scanner',
    heading: 'Built for what happens after “nice to meet you.”',
    description:
      'Dovvy helps independent professionals turn a good introduction into a meaningful next conversation.',
    eyebrow: 'THE IDEA BEHIND DOVVY',
    cta: {
      heading: 'See what happens after “nice to meet you.”',
      text: 'Scan a card from your last event and turn it into a follow-up.',
      note: 'No credit card required to start.',
    },
  },
  contact: {
    title: 'Contact',
    heading: 'Let’s keep the conversation going.',
    description:
      'Questions about Dovvy, your account, billing, or privacy? Start here.',
    eyebrow: 'WE’RE LISTENING',
    cta: {
      heading: 'Prefer to try Dovvy first?',
      text: 'Scanning one real card often answers most questions.',
      note: 'Start free. No credit card required.',
    },
  },
  privacy: {
    title: 'Privacy Policy',
    heading: 'The details behind your data.',
    description:
      'How Dovvy collects, uses, stores and protects personal information, including contact details from business cards and Google account data.',
    eyebrow: 'PRIVACY POLICY',
  },
  terms: {
    title: 'Terms of Service',
    heading: 'A clear understanding, from the start.',
    description:
      'The terms for using Dovvy, including plans, billing and cancellation, acceptable use, and limits of liability.',
    eyebrow: 'TERMS OF SERVICE',
  },
  'data-deletion': {
    title: 'Data Deletion',
    heading: 'Your data. Your next decision.',
    description:
      'Understand account deletion, connected Google services, and the records you keep elsewhere.',
    eyebrow: 'ACCOUNT & DATA DELETION',
  },
};
