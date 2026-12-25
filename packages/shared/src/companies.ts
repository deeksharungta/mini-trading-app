export interface Company {
  description: string;
  industry: string;
  headquarters: string;
  founded: string;
}

const company = (
  industry: string,
  headquarters: string,
  founded: string,
  description: string,
): Company => ({ industry, headquarters, founded, description });

// No free service has short, clear descriptions, and these facts rarely change.
export const COMPANIES: Record<string, Company> = {
  AAPL: company(
    'Technology',
    'Cupertino, CA',
    '1976',
    'Apple makes the iPhone, iPad, Mac and Apple Watch. The iPhone brings in about half of its sales. It also earns money from services such as the App Store, iCloud and Apple Music. Apple designs its own chips and software, and other companies build most of its devices.',
  ),
  MSFT: company(
    'Technology',
    'Redmond, WA',
    '1975',
    'Microsoft makes Windows and Office, and runs the Azure cloud, which rents computing power to other companies. Most of its customers are businesses that pay every month or year. It also owns LinkedIn, GitHub and Xbox, and is a large investor in OpenAI.',
  ),
  NVDA: company(
    'Chips',
    'Santa Clara, CA',
    '1993',
    'NVIDIA designs graphics chips. They began as parts for video games, and are now widely used in data centres to train and run AI, which is where most of its sales come from. It also makes networking equipment and software for its chips. Other companies, mainly TSMC, manufacture them.',
  ),
  AMZN: company(
    'Online retail',
    'Seattle, WA',
    '1994',
    'Amazon runs one of the world’s largest online stores, where it sells its own stock and earns fees from other sellers. It also owns AWS, which rents computing power to other companies and makes a large part of its profit. Its other businesses include Prime Video, ads, Whole Foods and Twitch.',
  ),
  GOOGL: company(
    'Internet',
    'Mountain View, CA',
    '1998',
    'Alphabet is the parent company of Google, which was founded in 1998. It owns Search, YouTube, Android and Google Cloud, and earns most of its money from ads. It also builds the Gemini AI models, and owns the driverless taxi company Waymo.',
  ),
  META: company(
    'Internet',
    'Menlo Park, CA',
    '2004',
    'Meta owns Facebook, Instagram, WhatsApp and Threads. Its apps are free to use, and it earns nearly all of its money from ads. It also makes virtual reality headsets and smart glasses, and spends heavily on AI.',
  ),
  TSLA: company(
    'Cars',
    'Austin, TX',
    '2003',
    'Tesla makes electric cars and sells them directly to drivers, without dealers. It runs its own network of fast chargers. It also sells batteries and solar products to homes and power companies, and is working on driverless cars and robots.',
  ),
  NFLX: company(
    'Entertainment',
    'Los Gatos, CA',
    '1997',
    'Netflix streams films, series and games to paying members around the world. It began by renting DVDs by post, and started streaming in 2007. It makes many of its own shows, and also sells a cheaper plan with ads.',
  ),
  AMD: company(
    'Chips',
    'Santa Clara, CA',
    '1969',
    'AMD designs processors and graphics chips for computers, game consoles and data centres. It competes with Intel in processors and with NVIDIA in graphics and AI chips. Other companies, mainly TSMC, manufacture them. In 2022 it bought Xilinx, which makes chips that can be reprogrammed.',
  ),
  INTC: company(
    'Chips',
    'Santa Clara, CA',
    '1968',
    'Intel designs and makes processors for laptops, desktops and servers. Unlike most of its rivals, it owns the factories that make many of its chips. It also offers those factories to other companies that need chips made.',
  ),
  COST: company(
    'Retail',
    'Issaquah, WA',
    '1983',
    'Costco runs large warehouse stores where members pay a yearly fee to buy groceries and other goods at low prices. It keeps prices close to what it pays, so the fees make up much of its profit. Its own brand is Kirkland Signature.',
  ),
  PEP: company(
    'Food and drinks',
    'Purchase, NY',
    '1965',
    'PepsiCo makes drinks and snacks. It was formed when Pepsi-Cola joined with the snack company Frito-Lay. Its brands include Pepsi, Gatorade, Lay’s, Doritos and Quaker, and snacks bring in a large part of its sales.',
  ),
  JPM: company(
    'Banking',
    'New York, NY',
    '2000',
    'JPMorgan Chase is one of the largest banks in the world. It was formed when J.P. Morgan and Chase Manhattan joined, and its history goes back to 1799. It serves people through Chase, and also does investment banking and manages money for clients.',
  ),
  V: company(
    'Payments',
    'San Francisco, CA',
    '1958',
    'Visa runs a payment network that connects banks, shops and cardholders. It doesn’t issue cards or lend money itself. Banks do that, and Visa earns a small fee when its network is used. It began in 1958 as BankAmericard.',
  ),
  KO: company(
    'Drinks',
    'Atlanta, GA',
    '1892',
    'Coca-Cola makes soft drinks, water, juice, tea and coffee. Its brands include Coke, Sprite, Fanta and Dasani. It mostly sells concentrates and syrups to partners, who add water, bottle the drinks and deliver them to shops.',
  ),
  DIS: company(
    'Entertainment',
    'Burbank, CA',
    '1923',
    'Disney makes films and series, and runs theme parks, hotels and cruises around the world. It owns Pixar, Marvel and Lucasfilm, which makes Star Wars, and most of the sports network ESPN. Its streaming services are Disney+ and Hulu.',
  ),
  NKE: company(
    'Clothing',
    'Beaverton, OR',
    '1964',
    'Nike designs and sells sports shoes, clothing and equipment, and shoes bring in most of its sales. Other companies make its products. It sells through its own shops and apps and through other retailers. It also owns the Jordan brand.',
  ),
  MCD: company(
    'Restaurants',
    'Chicago, IL',
    '1955',
    'McDonald’s runs a worldwide chain of fast food restaurants. Most are owned by local operators who pay it rent and fees, so it earns money even though it runs few of them itself. The first restaurant opened in 1940, and the company was founded in 1955.',
  ),
  BA: company(
    'Aerospace',
    'Arlington, VA',
    '1916',
    'Boeing makes passenger planes such as the 737 and 787, and its main rival is Airbus. It also builds military aircraft, satellites and spacecraft, and earns money from parts and repairs. A plane is ordered years before it is delivered.',
  ),
  UBER: company(
    'Transport',
    'San Francisco, CA',
    '2009',
    'Uber runs an app for booking rides and ordering food through Uber Eats. Most drivers and couriers work for themselves, and Uber keeps a part of each payment. It also moves goods for businesses through Uber Freight.',
  ),
};
