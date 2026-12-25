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

// Written by us, because other services own the text of theirs. These facts rarely change.
export const COMPANIES: Record<string, Company> = {
  AAPL: company(
    'Technology',
    'Cupertino, CA',
    '1976',
    'Apple designs and sells consumer electronics, software and online services. Its products include the iPhone, Mac, iPad, Apple Watch and AirPods, and the iPhone brings in about half of its sales. Its services include the App Store, iCloud, Apple Music and Apple Pay. The company designs its own chips and operating systems, and relies on partners to manufacture most of its devices. It sells to consumers, businesses and schools around the world.',
  ),
  MSFT: company(
    'Technology',
    'Redmond, WA',
    '1975',
    'Microsoft develops software, cloud services and devices for businesses and consumers. Its main products include Windows, the Microsoft 365 office apps and Azure, which rents computing power and AI tools to other companies. It also owns LinkedIn, GitHub and the Xbox games business. Most of its revenue comes from subscriptions and cloud services sold to organisations. Microsoft is also a major investor in OpenAI.',
  ),
  NVDA: company(
    'Chips',
    'Santa Clara, CA',
    '1993',
    'NVIDIA designs graphics processors, along with the networking equipment and software that connect and run them. Its chips were first used in video games, and are now widely used in data centres to train and run AI models. Data centres bring in most of its sales, and it also serves the gaming, professional design and car industries. NVIDIA relies on partners, mainly TSMC, to manufacture its chips.',
  ),
  AMZN: company(
    'Online retail',
    'Seattle, WA',
    '1994',
    'Amazon sells goods through its online stores and physical shops, and runs a marketplace where other sellers pay fees to reach its customers. Its cloud business, Amazon Web Services, rents computing power and storage to companies and governments, and earns a large part of its profit. The company also sells advertising, Prime memberships, and devices such as Kindle and Echo. Its other businesses include Whole Foods Market, Prime Video and Twitch.',
  ),
  GOOGL: company(
    'Internet',
    'Mountain View, CA',
    '1998',
    'Alphabet is the parent company of Google, whose products include Search, YouTube, Android, Chrome and Maps. Most of its revenue comes from advertising across these services. Google Cloud provides computing, data and AI tools to businesses, and the company develops the Gemini family of AI models. Alphabet also invests in newer businesses, such as the self-driving taxi service Waymo.',
  ),
  META: company(
    'Internet',
    'Menlo Park, CA',
    '2004',
    'Meta builds apps that help people connect, including Facebook, Instagram, WhatsApp, Messenger and Threads. The apps are free to use, and nearly all of the company’s revenue comes from advertisers who want to reach the people on them. Its Reality Labs division develops virtual reality headsets and smart glasses. Meta also invests heavily in AI, including its own models and data centres.',
  ),
  TSLA: company(
    'Cars',
    'Austin, TX',
    '2003',
    'Tesla designs, manufactures and sells electric vehicles, including the Model 3 and Model Y. It sells directly to customers instead of through dealers, and runs its own network of fast chargers. Its energy business supplies batteries and solar products to homes, businesses and power companies. The company is also developing self-driving software, a robotaxi service and humanoid robots.',
  ),
  NFLX: company(
    'Entertainment',
    'Los Gatos, CA',
    '1997',
    'Netflix is a subscription streaming service that offers films, series, documentaries and games in many languages. It both licenses content and produces its own, and earns most of its revenue from monthly memberships. A cheaper plan with adverts gives it a second source of income. The company began by renting DVDs by post, and started streaming in 2007.',
  ),
  AMD: company(
    'Chips',
    'Santa Clara, CA',
    '1969',
    'AMD designs processors and graphics chips for personal computers, servers and game consoles. Its products include Ryzen processors for PCs, EPYC processors for servers, Radeon graphics cards and Instinct chips for AI. It also makes adaptable chips for industrial, car and communications equipment, a business it gained by buying Xilinx in 2022. AMD relies on partners, mainly TSMC, to manufacture its chips.',
  ),
  INTC: company(
    'Chips',
    'Santa Clara, CA',
    '1968',
    'Intel designs and manufactures processors for laptops, desktops and servers. Its best-known products are the Core processors for PCs and the Xeon processors for data centres. Unlike many of its rivals, Intel owns the factories that make many of its chips, and it is working to manufacture chips for other companies as well. Its main customers are the companies that build computers and run cloud services.',
  ),
  COST: company(
    'Retail',
    'Issaquah, WA',
    '1983',
    'Costco operates membership warehouses that sell a limited range of goods in large quantities at low prices. Its shops carry groceries, electronics, clothing and household goods, and many also have a pharmacy or petrol station. The company keeps its margins low, so the yearly fees paid by members make up a large share of its profit. Its own brand, Kirkland Signature, is sold across most categories.',
  ),
  PEP: company(
    'Food and drinks',
    'Purchase, NY',
    '1965',
    'PepsiCo makes, markets and sells drinks and snacks around the world. Its drinks include Pepsi, Mountain Dew and Gatorade, and its food brands include Lay’s, Doritos, Cheetos and Quaker. Food brings in more than half of its revenue. The company was formed in 1965, when Pepsi-Cola merged with the snack maker Frito-Lay, and it sells through supermarkets, smaller shops and restaurants.',
  ),
  JPM: company(
    'Banking',
    'New York, NY',
    '2000',
    'JPMorgan Chase is a financial services company and the largest bank in the United States. Under the Chase brand, it offers accounts, credit cards, mortgages and loans to consumers and small businesses. Under the J.P. Morgan brand, it provides investment banking, trading and payment services to companies and governments, and manages money for institutions and wealthy clients. The company traces its history back to 1799.',
  ),
  V: company(
    'Payments',
    'San Francisco, CA',
    '1958',
    'Visa runs one of the world’s largest payment networks, connecting consumers, shops, banks and governments. It doesn’t issue cards or lend money. Banks do that, and Visa earns fees when payments pass through its network. It also sells services that help prevent fraud, manage risk and move money across borders. The network began in 1958 as BankAmericard, a credit card programme run by Bank of America.',
  ),
  KO: company(
    'Drinks',
    'Atlanta, GA',
    '1892',
    'Coca-Cola owns and markets a wide range of drinks, including soft drinks, water, sports drinks, juice, tea and coffee. Its brands include Coca-Cola, Sprite, Fanta, Dasani and Minute Maid. The company mostly sells concentrates and syrups to bottling partners, who make the finished drinks and deliver them to shops and restaurants. Its products are sold in more than 200 countries and territories.',
  ),
  DIS: company(
    'Entertainment',
    'Burbank, CA',
    '1923',
    'Disney is an entertainment company with businesses in film, television, streaming, sport and theme parks. Its studios include Pixar, Marvel and Lucasfilm, which makes Star Wars. It runs the Disney+ and Hulu streaming services, and owns most of the sports network ESPN. Its parks, hotels and cruise ships operate across North America, Europe and Asia, and it also sells toys and other products based on its characters.',
  ),
  NKE: company(
    'Clothing',
    'Beaverton, OR',
    '1964',
    'Nike designs and sells sports shoes, clothing and equipment, and shoes bring in most of its revenue. Its brands include Nike, Jordan and Converse. The company relies on independent factories to make its products, and most of them are in Asia. It sells to other retailers, and directly to customers through its own shops, website and apps.',
  ),
  MCD: company(
    'Restaurants',
    'Chicago, IL',
    '1955',
    'McDonald’s operates and franchises fast food restaurants in more than 100 countries. About 95% of its restaurants are run by independent owners, who pay the company rent, royalties and fees. The company also earns money from the restaurants it runs itself. Its menu is built around burgers, fries, chicken, breakfast and drinks, with some items made for local tastes.',
  ),
  BA: company(
    'Aerospace',
    'Arlington, VA',
    '1916',
    'Boeing designs, builds and services passenger aircraft, military aircraft, satellites and space systems. Its passenger aircraft include the 737, 777 and 787, and are sold to airlines and leasing companies around the world. Its defence business supplies fighter jets, helicopters and other equipment to the United States and its allies. A third business provides parts, repairs and training for aircraft already in use.',
  ),
  UBER: company(
    'Transport',
    'San Francisco, CA',
    '2009',
    'Uber runs a technology platform that connects people with rides, food delivery and freight transport. Its ride service brings together passengers and independent drivers, and Uber Eats delivers meals and groceries from restaurants and shops. The company earns money by keeping part of each payment, and also sells advertising in its apps. Uber Freight connects businesses that need to move goods with trucking companies.',
  ),
};
