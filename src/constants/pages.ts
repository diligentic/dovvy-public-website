export type PageDetails = {
  title: string;
  heading: string;
  description: string;
  eyebrow: string;
};

export const PAGES: Record<string, PageDetails> = {
  'how-it-works': {
    title: 'How It Works',
    heading: 'A great introduction deserves a next step.',
    description:
      'From the business card in your pocket to the follow-up in your drafts. A simple workflow that keeps you in control.',
    eyebrow: 'THE DOVVY WORKFLOW',
  },
  pricing: {
    title: 'Pricing',
    heading: 'Simple pricing for better networking follow-up.',
    description:
      'Scan the cards you collect, review the details, and prepare personal follow-up drafts without adopting a complicated CRM.',
    eyebrow: 'MORE CONNECTIONS. LESS COMPLICATION.',
  },
  'your-data': {
    title: 'Your Data',
    heading: 'Your connections. Your control.',
    description:
      'A clear look at your contact data, Google connections, and the decisions that stay with you.',
    eyebrow: 'TRUST STARTS WITH CLARITY',
  },
  about: {
    title: 'About',
    heading: 'Built for what happens after “nice to meet you.”',
    description:
      'Dovvy helps independent professionals turn a good introduction into a meaningful next conversation.',
    eyebrow: 'THE IDEA BEHIND DOVVY',
  },
  contact: {
    title: 'Contact',
    heading: 'Let’s keep the conversation going.',
    description:
      'Questions about Dovvy, your account, billing, or privacy? Start here.',
    eyebrow: 'WE’RE LISTENING',
  },
  privacy: {
    title: 'Privacy Policy',
    heading: 'The details behind your data.',
    description: 'An overview of the data involved in the Dovvy workflow.',
    eyebrow: 'PRIVACY POLICY',
  },
  terms: {
    title: 'Terms of Service',
    heading: 'A clear understanding, from the start.',
    description: 'The rules for using Dovvy.',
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
