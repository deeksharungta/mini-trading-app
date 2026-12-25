import type { NewsItem } from '@mini-trading/shared';

type SavedNews = [day: string, url: string, headline: string][];

const NVIDIA = 'https://blogs.nvidia.com/blog';
const GOOGLE = 'https://blog.google';
const AMD = 'https://newsroom.amd.com/news';
const INTEL = 'https://www.intel.com/content/www/us/en/newsroom/news';
const JPMORGAN = 'https://www.jpmorganchase.com/newsroom/stories';

// Real articles from the companies' own websites. Little of the daily news about these has pictures.
const SAVED: Partial<Record<string, SavedNews>> = {
  NVDA: [
    [
      '2026-12-17',
      `${NVIDIA}/developers-simulation-frontier-ai-agents/`,
      'Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents',
    ],
    [
      '2026-12-07',
      `${NVIDIA}/reindustrializing-america-advanced-semiconductors-supply-chains/`,
      'American Manufacturing Needs You, NVIDIA’s Suppliers Say',
    ],
    [
      '2026-12-07',
      `${NVIDIA}/neurips-open-models-research/`,
      'NVIDIA Open Models Invite Researchers to Break Ground Across Fields',
    ],
    [
      '2026-12-03',
      `${NVIDIA}/grid-data-centers/`,
      'Light Switch to Dimmer: NVIDIA’s Vladimir Troy and Warren Barkley on Data Centers That Work With the Grid',
    ],
  ],
  GOOGL: [
    [
      '2026-12-23',
      `${GOOGLE}/company-news/inside-google/around-the-globe/google-asia/japan-creative-community-ai-responsible-2026/`,
      'How we’re partnering with Japan’s creative community to build AI responsibly',
    ],
    [
      '2026-12-22',
      `${GOOGLE}/innovation-and-ai/infrastructure-and-cloud/google-cloud/gm-onstar-gemini-cadillac-lyriq/`,
      'GM is building its new in-car OnStar assistant with Google Cloud and Gemini',
    ],
    [
      '2026-12-21',
      `${GOOGLE}/innovation-and-ai/technology/ai/google-ai-tips-2026/`,
      '70 of our most helpful tips and prompts of 2026',
    ],
    [
      '2026-12-18',
      `${GOOGLE}/innovation-and-ai/technology/ai/2026-google-year-in-review/`,
      'Google’s 2026 year in review: Research breakthroughs for the agentic era',
    ],
  ],
  AMD: [
    [
      '2026-12-16',
      `${AMD}/powered-by-amd-the-lux-supercomputer-accelerates-us-science-and-sovereign-ai/`,
      'Powered by AMD, the Lux Supercomputer Accelerates US Science and Sovereign AI',
    ],
    [
      '2026-12-15',
      `${AMD}/amd-hyperloom-expands-to-select-radeon-gpus-and-ryzen-ai-max/`,
      'AMD Hyperloom Expands to Select Radeon GPUs and Ryzen AI Max',
    ],
    [
      '2026-12-07',
      `${AMD}/amd-deal-advances-physical-ai-robotics-simulation/`,
      'AMD Acquires Robotec.ai to Advance Physical AI and Robotics',
    ],
    [
      '2026-12-04',
      `${AMD}/amd-tsmc-build-future-advanced-computing-america/`,
      'AMD and TSMC: Building the Future of Advanced Computing in America',
    ],
  ],
  INTC: [
    [
      '2026-12-23',
      `${INTEL}/artificial-intelligence/gpu-d270-frontier-ai-models.html`,
      'Intel GPU D270: Software Ready for Evolving AI Models',
    ],
    [
      '2026-12-22',
      `${INTEL}/artificial-intelligence/samsung-ai-powered-vran-commercial-networks.html`,
      'Samsung and Intel bring AI-powered vRAN to commercial networks',
    ],
    [
      '2026-12-22',
      `${INTEL}/client-computing/2026-budget-buyers-guide.html`,
      'Budget laptop buyer’s guide: Choosing the right Intel-powered laptop',
    ],
    [
      '2026-11-10',
      `${INTEL}/artificial-intelligence/altera-sensor-integration-edge-physical-ai.html`,
      'Intel and Altera simplify sensor integration for edge and physical AI',
    ],
  ],
  JPM: [
    [
      '2026-12-08',
      `${JPMORGAN}/dontrelle-inman`,
      'From wide receiver to wealth advisor: Overcoming setbacks and having a plan',
    ],
    [
      '2026-12-07',
      `${JPMORGAN}/la28-lasting-small-business-growth`,
      'Building lasting small-business growth in Los Angeles',
    ],
    [
      '2026-07-29',
      `${JPMORGAN}/a-new-playbook-for-affordable-housing-in-miami`,
      'A new playbook for affordable housing in Miami',
    ],
    [
      '2026-06-02',
      `${JPMORGAN}/how-jpmc-is-supporting-the-future-of-farming-in-iowa`,
      'How JPMorganChase is supporting the future of farming in Iowa',
    ],
  ],
};

export const savedNews = (symbol: string): NewsItem[] =>
  (SAVED[symbol] ?? []).map(([day, url, headline], index) => ({
    // Alpaca's ids are above zero.
    id: -1 - index,
    headline,
    source: new URL(url).hostname.replace(/^www\./, ''),
    url,
    // Midday, so it is the same day in most time zones.
    time: Date.parse(`${day}T12:00Z`),
  }));
