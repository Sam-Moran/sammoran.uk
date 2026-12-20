export interface Section {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export interface StackGroup {
  readonly label: string;
  readonly items: readonly string[];
}

export interface CompanyPage {
  readonly name: string;
  readonly website: string;
  readonly description: string;
  readonly current: boolean;
  readonly tenure: string;
  readonly lede: string;
  readonly sections: readonly Section[];
  readonly highlights: readonly string[];
  readonly stack: readonly StackGroup[];
}

export const slugOf = (name: string): string => name.toLowerCase().replaceAll(' ', '-');

export const pagePath = (name: string): string => `/career/${slugOf(name)}/`;

export const krakenPage: CompanyPage = {
  name: 'Kraken',
  website: 'https://www.kraken.tech/',
  description:
    'What I do at Kraken, connecting our platform to the cloud platforms of car, charger, heat pump and battery makers.',
  current: true,
  tenure: 'Software Engineer from Jan 2023, Senior Software Engineer since Aug 2024',
  lede: "I work on the Flex side of Kraken that talks to the devices in people's homes. Electric and hybrid cars, EV chargers, heat pumps and home batteries from some of the biggest companies in the world: Ford, Tesla, VW, Mercedes, Huawei, Nest, Myenergi and Ohme are just some of the integrations running on code I've written.",
  sections: [
    {
      heading: 'What I build',
      paragraphs: [
        'I build the integrations between Kraken the platform and the cloud platforms of our partners. Starting with how a customer gets their device onto the platform in the first place.',
        'Once a device is on, making sure it does what we and the customer want. Its telemetry comes to us in whichever way the partner offers it. That might be polling, websockets, webhooks or Kafka, and some partners use more than one! Processing billions of telemetry readings every single day the world over.',
        'That data goes up to optimisation, who decide what each device, each site and each fleet should do, based on what the trading partners of our clients need. I take those instructions and turn them into control of the devices, all over the world. That means sending millions of API calls.',
      ],
    },
    {
      heading: 'The platform underneath',
      paragraphs: [
        "I also build the abstractions that let other teams and integration partners integrate on our platform without having to learn all of it. Not everyone needs to know what data store (often DynamoDB) we're using, or how we send async messages (usually SQS). They just want to get or set or send or receive as easily, reliably and repeatably.",
        'Alongside that I work on the way we build and ship. Faster builds of our core services, a shorter route to production and a better developer experience. Reducing the time from ideation to production wherever possible.',
      ],
    },
    {
      heading: 'Who I build for',
      paragraphs: [
        'Being customer obsessed here is not only about the customers of our energy partners. It is the energy partners themselves, and sometimes the internal users at those companies, and my colleagues in Kraken. My job is making sure everyone has the right tools to do what they need, whatever that turns out to be, often before they even realise it!',
      ],
    },
  ],
  highlights: [
    'Built the abstractions that let more than 40 further integrations plug into our framework, and built over half a dozen myself.',
    'Made our pipelines much quicker, both to build and to get a merged change into production, and shared those learnings to increase the velocity of sister teams.',
    'Built tooling that tests the whole life of a device, so a new team could take on manual testing.',
    'Mentored engineers from Jedlix, who went on to migrate about 50,000 customers with no downtime.',
    'Sharing my experiences of agentic AI workflows with Claude to supercharge product delivery.',
  ],
  stack: [
    { label: 'Languages', items: ['TypeScript', 'Python'] },
    { label: 'Front end', items: ['Astro'] },
    {
      label: 'AWS',
      items: ['Lambda', 'ECS', 'API Gateway', 'DynamoDB', 'SQS', 'S3'],
    },
    { label: 'Infrastructure as code', items: ['AWS CDK', 'CloudFormation'] },
    { label: 'Data and messaging', items: ['Redis', 'Kafka'] },
    { label: 'Observability', items: ['Grafana'] },
  ],
};

export const cinchPage: CompanyPage = {
  name: 'Cinch',
  website: 'https://www.cinch.co.uk/',
  description:
    'What I did at Cinch, working on the finance journey for an online car retailer and setting up how we run what we build.',
  current: false,
  tenure: 'Software Engineer, Nov 2021 to Dec 2022',
  lede: 'Cinch is a UK online car retailer part of the Constellation Automotive Group, where you can find a car, finance and have it delivered like you would batteries from Amazon. I worked on the finance journey, making car buying faff free.',
  sections: [
    {
      heading: 'What I worked on',
      paragraphs: [
        'The finance journey is the part of buying a car where you work out how to pay for it. It needs to be quick, clear and easy to trust, because it is where a lot of people decide whether to go ahead. We would receive applications from the Finance Application team, so we needed strict contracts for the handoffs. Equally we needed to ensure that downstream of us the checkout and orders team knew where we were in the process.',
        'It was built with React and Gatsby on the front end, and TypeScript and AWS CDK behind it.',
        "My part of the platform was dealing with finance offers. Customers would apply via Cinch for finance from numerous providers such as Blackhorse and Motornovo, we'd receive those offers and display them to customers in order to purchase a car from our platform.",
      ],
    },
    {
      heading: 'How we ran it',
      paragraphs: [
        'I also set up our knowledge spaces from scratch. Alarm runbooks for whoever was on call, support cookbooks for the questions that kept coming up, and incident reviews so we learned from what went wrong.',
      ],
    },
  ],
  highlights: [
    'Built with TypeScript, AWS CDK, React and Gatsby.',
    'Set up our knowledge spaces from scratch, with alarm runbooks, support cookbooks and incident reviews.',
    'Simplified and made consistent our emails. Previously there was no component library, and every email looked completely different without consistent styling or messaging. I built reusable components that could be styled by our UI/UX designers.',
  ],
  stack: [
    { label: 'Languages', items: ['TypeScript'] },
    { label: 'Front end', items: ['React', 'Gatsby'] },
    { label: 'Infrastructure as code', items: ['AWS CDK'] },
    { label: 'Observability', items: ['Datadog'] },
  ],
};

export const companyPages: readonly CompanyPage[] = [krakenPage, cinchPage];
