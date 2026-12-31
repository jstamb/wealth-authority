// Shared by the server's prebuilt route map and client-side navigation.
export const directoryMeta = {
  '/cities': {
    title: 'Wealth Management by City | Wealth Authority',
    description: 'Browse local wealth management guides by city. Explore local costs, tax considerations and questions to ask a financial advisor.',
    canonical: 'https://www.wealthauthority.org/cities',
  },
  '/strategies': {
    title: 'Wealth Management Strategies | Wealth Authority',
    description: 'Browse guides to retirement, investing, tax planning and estate planning. Choose a topic to explore the related questions and articles.',
    canonical: 'https://www.wealthauthority.org/strategies',
  },
  '/find-advisor': {
    title: 'Find a Financial Advisor | Wealth Authority',
    description: 'Tell us about your goals and preferences to request a match with a financial advisor.',
    canonical: 'https://www.wealthauthority.org/find-advisor',
  },
} as const;
