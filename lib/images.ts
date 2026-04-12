// Curated Unsplash URLs — commercial use permitted per Unsplash license.
// Use high-quality, contextually appropriate imagery for a premium creative studio aesthetic.

export const images = {
  // Featured work
  medabroad:
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=85',
  vidhyaShekhar:
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=85',

  // Hero accents
  heroAccent:
    'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=1600&q=85',

  // Additional work cards
  work0: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1600&q=85',
  work1: 'https://images.unsplash.com/photo-1561070791-2526d30994b8?auto=format&fit=crop&w=1600&q=85',
  work2: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=85',
  work3: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=85',
  work4: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85',
  work5: 'https://images.unsplash.com/photo-1500622944204-b135684e99fd?auto=format&fit=crop&w=1600&q=85',

  // About page
  aboutStudio:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85',
  aboutTeam:
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=85',
  founderPortrait:
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1600&q=85',

  // Medabroad deep-dive (before/after mockups)
  beforeMockup:
    'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=85',
  afterMockup:
    'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1200&q=85',
};

// Map work project imageKey to URL (used in Work page)
export function getProjectImage(key: string): string {
  return (images as Record<string, string>)[key] || images.heroAccent;
}
