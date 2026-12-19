export interface Role {
  readonly title: string;
  readonly from: string;
  readonly to?: string;
  readonly summary?: string;
  readonly details?: readonly string[];
  readonly skills?: readonly string[];
}

export interface Company {
  readonly name: string;
  readonly page?: string;
  readonly note: string;
  readonly roles: readonly Role[];
}

export const krakenHighlights: readonly string[] = [
  'Built the abstractions that let more than 40 further integrations plug into our framework, and built over half a dozen myself.',
  'Made our pipelines much quicker, both to build and to get a merged change into production, and shared those learnings to increase the velocity of sister teams.',
  'Built tooling that tests the whole life of a device, so a new team could take on manual testing.',
  'Mentored engineers from Jedlix, who went on to migrate about 50,000 customers with no downtime.',
  'Sharing my experiences of agentic AI workflows with Claude to supercharge product delivery.',
];

export const career: readonly Company[] = [
  {
    name: 'Kraken',
    page: '/career/kraken/',
    note: 'Remote',
    roles: [
      {
        title: 'Senior Software Engineer',
        from: '2024-08',
        summary:
          'I build backend systems that process billions of telemetry events a day and control close to 750,000 smart energy devices such as electric and hybrid cars, EV chargers, heat pumps and home batteries, from manufacturers including Tesla, Ford, VW and Hypervolt.',
        details: krakenHighlights,
        skills: ['TypeScript', 'AWS', 'Serverless', 'Grafana'],
      },
      { title: 'Software Engineer', from: '2023-01', to: '2024-08' },
    ],
  },
  {
    name: 'Cinch',
    note: 'Payments and financing',
    roles: [
      {
        title: 'Software Engineer',
        from: '2021-11',
        to: '2022-12',
        summary:
          'I worked on the finance journey, making car buying faff free. Sadly, I did not work with Rylan.',
        details: [
          'Built with TypeScript, AWS CDK, React and Gatsby.',
          'Set up our knowledge spaces from scratch, with alarm runbooks, support cookbooks and incident reviews.',
        ],
        skills: ['TypeScript', 'AWS CDK', 'React', 'Datadog'],
      },
    ],
  },
  {
    name: 'Click Travel, a TravelPerk company',
    note: 'Remote',
    roles: [
      {
        title: 'Software Engineer, TravelPerk secondment',
        from: '2021-08',
        to: '2021-10',
        summary:
          'One of the first to be seconded over after the acquisition, working with a team in Barcelona on hotels.',
      },
      {
        title: 'Software Engineer',
        from: '2019-12',
        to: '2021-10',
        summary:
          'I followed test driven development in Node.js on AWS, with some Java and Angular.',
        details: [
          'Led incidents from the first investigation through to review.',
          'Worked directly with third party providers and customer support tickets.',
        ],
        skills: ['Node.js', 'AWS', 'Java', 'React'],
      },
    ],
  },
  {
    name: 'Northcoders',
    note: 'Manchester',
    roles: [
      {
        title: 'Trainee Software Developer',
        from: '2019-05',
        to: '2019-08',
        summary:
          'An intensive 13 week bootcamp, finishing with a multi user Android app.',
      },
    ],
  },
  {
    name: 'Network Rail',
    note: 'Leyland',
    roles: [
      {
        title: 'Signaller',
        from: '2019-02',
        to: '2019-04',
        summary: 'Training and signal box shadowing before I moved into software.',
      },
    ],
  },
  {
    name: 'Royal Mail',
    note: 'Southport',
    roles: [
      {
        title: 'Workplace Coach, Postman and Collections Driver',
        from: '2008-12',
        to: '2019-02',
        summary: 'I trained and mentored new and existing colleagues.',
      },
    ],
  },
  {
    name: 'Merseyside Police',
    note: 'Southport',
    roles: [
      {
        title: 'Special Constable',
        from: '2010-03',
        to: '2013-02',
        summary:
          'Neighbourhood policing, including being officer in charge at public events.',
      },
    ],
  },
  {
    name: 'Southport Football Club',
    note: 'Haig Avenue',
    roles: [
      {
        title: 'Stadium Manager and Groundsman',
        from: '2006-06',
        to: '2008-06',
        summary: 'Kept the ground match day ready and travelled with the first team.',
      },
    ],
  },
];
