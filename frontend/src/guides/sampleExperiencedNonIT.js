const sampleExperiencedNonIT = {
  id: 'experienced-non-it',
  name: 'Experienced Non-IT',
  header: {
    name: 'PRIYA MENON',
    subtitle: 'Regional Sales Manager | 8 years of experience',
    contact: ['+91 90000 00000', 'priya.menon@example.com', 'linkedin.com/in/priya-menon-sample', 'Mumbai'],
    tip: 'Put your title and years of experience under your name. Non-IT recruiters scan for domain, team size and revenue numbers. No code links needed.',
  },
  sections: [
    {
      page: 1,
      heading: 'Professional Summary',
      tip: 'Three lines: years of experience, your domain, and your biggest result in money, growth or team size.',
      blocks: [{ kind: 'text', text: 'Sales and business development manager with 8 years of experience in healthcare and consumer products. Grew regional revenue by 32% in 12 months, led a team of 12 sales executives, and opened 3 new markets. Seeking a Senior Sales Manager role.' }],
    },
    {
      page: 1,
      heading: 'Areas of Expertise',
      tip: 'Use the exact skill names from the job post: "Key Account Management", "Pipeline Forecasting". ATS matches these words.',
      blocks: [{ kind: 'list', items: [
        'Sales: Key account management, lead generation, negotiation, pipeline forecasting',
        'Leadership: Team coaching, target setting, hiring, performance reviews',
        'Tools: Salesforce CRM, MS Excel (advanced), Power BI basics',
        'Domain: Healthcare distribution, FMCG, B2B sales',
      ] }],
    },
    {
      page: 1,
      heading: 'What I Can Do',
      tip: 'Two to four lines on the work you can take on from day one, in plain words.',
      blocks: [{ kind: 'list', items: [
        'Build and run a regional sales pipeline from lead to renewal.',
        'Coach teams to hit and beat revenue targets.',
        'Win and grow large accounts through long-term relationships.',
        'Enter new markets and set up distributor networks.',
      ] }],
    },
    {
      page: 1,
      heading: 'Work Experience',
      tip: 'Latest role first. Show money and scale in every bullet: revenue, accounts, team size, budget. Describe results, not duties.',
      blocks: [
        {
          kind: 'entry',
          title: 'Regional Sales Manager | Sample Healthcare Ltd, Mumbai',
          sub: 'Apr 2021 - Present (5 years 8 months)',
          bullets: [
            'Grew regional revenue by 32% (from Rs 5 crore to Rs 6.6 crore) in 12 months.',
            'Led 12 sales executives and raised team target achievement from 78% to 96%.',
            'Opened 3 new markets by signing 18 distributors in 2 years.',
            'Cut customer churn by 20% through quarterly account reviews.',
          ],
        },
        {
          kind: 'entry',
          title: 'Senior Sales Executive | Sample Consumer Co., Pune',
          sub: 'Jun 2018 - Mar 2021 (2 years 10 months)',
          bullets: [
            'Managed 40 key accounts worth Rs 3 crore a year.',
            'Exceeded annual target by 18% for 3 years in a row.',
          ],
        },
      ],
    },
    {
      page: 2,
      heading: 'Earlier Experience',
      tip: 'Keep older roles short: title, company, years and one or two bullets.',
      blocks: [
        {
          kind: 'entry',
          title: 'Sales Executive | Sample Distribution Pvt Ltd, Pune',
          sub: 'Jul 2016 - May 2018',
          bullets: [
            'Handled 25 retail accounts and grew monthly orders by 22%.',
            'Trained 6 new joiners on product knowledge and billing.',
          ],
        },
      ],
    },
    {
      page: 2,
      heading: 'Key Achievements',
      tip: 'Optional. Put your 2 or 3 biggest wins here so they are seen even if the recruiter skims.',
      blocks: [{ kind: 'list', items: [
        'Best Regional Manager Award 2024 among 9 regions.',
        'Launched a distributor incentive plan that lifted sales by 15%.',
        'Presented the regional growth plan to the leadership team.',
      ] }],
    },
    {
      page: 2,
      heading: 'Education and Certifications',
      tip: 'At this level, education goes at the bottom. Add only certifications that help the role.',
      blocks: [
        { kind: 'entry', title: 'MBA in Marketing | Sample Business School, Pune', sub: '2014 - 2016', bullets: [] },
        { kind: 'entry', title: 'B.Com | Sample College, Pune', sub: '2011 - 2014', bullets: [] },
        { kind: 'entry', title: 'Certified Sales Professional (Sample Institute)', sub: '2022', bullets: [] },
      ],
    },
  ],
}

export default sampleExperiencedNonIT