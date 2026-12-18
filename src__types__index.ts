export interface Service { slug: string; name: string; summary: string; description: string; icon: string; starting_price: number; features: string[] }
export interface PortfolioProject { slug: string; title: string; category: string; summary: string; description: string; tech: string[]; year: number | null; live_url?: string | null; github_url?: string | null }
