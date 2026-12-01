const sampleCreative = {
  id: 'creative',
  name: 'Creative',
  header: {
    name: 'NISHA ROY',
    contact: [
      '+91 90000 00000',
      'nisha.roy@example.com',
      'portfolio.example.com',
      'behance.net/nisha-sample',
      'Pune',
    ],
    tip: 'Put your portfolio link right under your name, as plain text. In creative roles, your work matters more than your resume.',
  },
  sections: [
    {
      heading: 'Summary',
      tip: 'Say your specialty, your tools and one result with a number. Keep the resume itself plain and one column. Show your creativity in the portfolio.',
      blocks: [
        {
          kind: 'text',
          text: 'UI/UX designer who turns user research into simple, clear screens. Designed 3 mobile app case studies in Figma and raised sign-ups by 18% in a college app project. Seeking a Junior UI/UX Designer role.',
        },
      ],
    },
    {
      heading: 'Tools and Skills',
      tip: 'Write tool names exactly as job posts do: Figma, Adobe XD, Canva. These are the keywords ATS looks for.',
      blocks: [
        {
          kind: 'list',
          items: [
            'Design: Figma, Adobe XD, Canva, Adobe Illustrator',
            'UX: User research, wireframing, prototyping, usability testing, user flows',
            'Other: Basic HTML and CSS, Google Analytics, design systems',
          ],
        },
      ],
    },
    {
      heading: 'Case Studies',
      tip: 'For each project write the problem, what you did and the result. Always link the full case study in your portfolio.',
      blocks: [
        {
          kind: 'entry',
          title: 'Food Order App Redesign',
          sub: 'Figma | portfolio.example.com/food-app',
          bullets: [
            'Problem: 60% of test users dropped off at the checkout screen.',
            'Interviewed 8 users, mapped their journey and redesigned checkout from 6 steps to 3.',
            'Result: usability test completion rose from 52% to 87%.',
          ],
        },
        {
          kind: 'entry',
          title: 'Campus Events App',
          sub: 'Figma, Canva | portfolio.example.com/campus',
          bullets: [
            'Designed 20+ screens and a clickable prototype for a college events app.',
            'Created a colour and type system that kept every screen consistent.',
            'Result: sign-ups rose 18% after the redesign launched.',
          ],
        },
      ],
    },
    {
      heading: 'Experience',
      tip: 'Internships and freelance work count. List the client or company, your role and one result per bullet.',
      blocks: [
        {
          kind: 'entry',
          title: 'Design Intern | Sample Studio, Pune',
          sub: 'Jan - Jun 2026',
          bullets: [
            'Designed 12 social media banners and 3 landing page layouts for client brands.',
            'Helped run 5 usability tests and wrote summary reports for the team.',
          ],
        },
      ],
    },
    {
      heading: 'Education',
      tip: 'Use the standard heading "Education" with degree, school and years on clear lines.',
      blocks: [
        {
          kind: 'entry',
          title: 'B.Des in Communication Design | Sample Design School, Pune',
          sub: '2022 - 2026',
          bullets: [],
        },
      ],
    },
  ],
}

export default sampleCreative