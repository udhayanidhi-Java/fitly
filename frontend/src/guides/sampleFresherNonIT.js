const sampleFresherNonIT = {
  id: 'fresher-non-it',
  name: 'Fresher Non-IT',
  header: {
    name: 'MEERA NAIR',
    contact: [
      '+91 90000 00000',
      'meera.nair@example.com',
      'linkedin.com/in/meera-nair-sample',
      'Kochi, Kerala',
    ],
    tip: 'Keep contact details in the page body, not in a header or footer. Add a LinkedIn link, because HR teams often check it. Skip the photo and date of birth.',
  },
  sections: [
    {
      heading: 'Career Objective',
      tip: 'Two lines. Name the exact role you want and your strongest skill. Copy the role title from the job post so the ATS matches it.',
      blocks: [
        {
          kind: 'text',
          text: 'Commerce graduate with strong communication, MS Excel and customer-handling skills, seeking a Business Development Executive role. Completed a sales internship where I handled 40+ customer queries a day.',
        },
      ],
    },
    {
      heading: 'Education',
      tip: 'Freshers without tech projects should put Education first. Write degree, college, years and CGPA on clear lines so ATS can read your graduation year.',
      blocks: [
        {
          kind: 'entry',
          title: 'B.Com (Commerce) | Sample Arts and Science College, Kochi',
          sub: '2023 - 2026 | CGPA 8.2 / 10',
          bullets: [],
        },
        {
          kind: 'entry',
          title: 'Higher Secondary (Commerce) | Sample Higher Secondary School',
          sub: '2021 - 2023 | 88%',
          bullets: [],
        },
      ],
    },
    {
      heading: 'Internship',
      tip: 'Treat your internship like a job. Use action verbs and numbers: "handled 40 queries a day" is stronger than "handled customer queries".',
      blocks: [
        {
          kind: 'entry',
          title: 'Sales Intern | Sample Retail Co., Kochi',
          sub: 'May - Jul 2025 (2 months)',
          bullets: [
            'Handled 40+ customer queries a day in store and on chat, with a 90% positive feedback rating.',
            'Helped close 15 new customer accounts by following up on leads and explaining product offers.',
            'Prepared weekly sales sheets in MS Excel using formulas and pivot tables.',
          ],
        },
      ],
    },
    {
      heading: 'Skills',
      tip: 'List the tools and skills the job post names, using the same words. Put hard skills (Excel) and soft skills (communication) in separate lines.',
      blocks: [
        {
          kind: 'list',
          items: [
            'Tools: MS Excel (formulas, pivot tables), MS Word, MS PowerPoint, Tally basics',
            'Business: Lead follow-up, customer handling, basic accounting, report preparation',
            'Soft skills: Communication, teamwork, time management, negotiation',
            'Languages: English, Hindi, Malayalam, Tamil',
          ],
        },
      ],
    },
    {
      heading: 'Achievements and Activities',
      tip: 'Use this section to show leadership and teamwork, which non-IT recruiters look for. Always add a number: team size, audience size or result.',
      blocks: [
        {
          kind: 'list',
          items: [
            'Organised a college commerce fest for 300+ students as event coordinator.',
            'Led a 5-member team to second place in an inter-college business quiz.',
            'Volunteer in the NSS unit: helped run 3 community awareness drives.',
          ],
        },
      ],
    },
  ],
}

export default sampleFresherNonIT