const sampleExperiencedIT = {
  id: 'experienced-it',
  name: 'Experienced IT',
  header: {
    name: 'RAVI SHARMA',
    subtitle: 'Senior Software Engineer | 6 years of experience',
    contact: ['+91 90000 00000', 'ravi.sharma@example.com', 'linkedin.com/in/ravi-sharma-sample', 'github.com/ravi-sample', 'Bangalore'],
    tip: 'Two pages is fine with 5+ years of experience. Put your title and years of experience right under your name so a recruiter sees them first. Keep contact details in the page body.',
  },
  sections: [
    {
      page: 1,
      heading: 'Professional Summary',
      tip: 'Three lines: years of experience, your domain, and your biggest result with a number.',
      blocks: [{ kind: 'text', text: 'Backend engineer with 6 years of experience building Java and Spring Boot services for fintech products. Cut average API response time by 40%, led a team of 5 engineers, and moved a monolith to microservices on AWS, saving 30% in infrastructure cost.' }],
    },
    {
      page: 1,
      heading: 'Core Skills',
      tip: 'Copy 8 to 12 keywords from the job description with the same spelling. ATS ranks you by these matches.',
      blocks: [{ kind: 'list', items: [
        'Languages: Java, SQL, Python (basics)',
        'Backend: Spring Boot, Microservices, REST APIs, Kafka, Redis',
        'Cloud and DevOps: AWS (EC2, S3, RDS), Docker, Jenkins, CI/CD',
        'Databases: MySQL, PostgreSQL, MongoDB',
      ] }],
    },
    {
      page: 1,
      heading: 'What I Can Do',
      tip: 'Two to four lines on the work you can take on from day one. It helps a recruiter match you to the role quickly.',
      blocks: [{ kind: 'list', items: [
        'Design and build scalable backend services and APIs.',
        'Lead cloud migrations and improve system performance.',
        'Mentor junior engineers and run code reviews.',
        'Work with product managers to deliver features sprint by sprint.',
      ] }],
    },
    {
      page: 1,
      heading: 'Work Experience',
      tip: 'Latest role first. Write title, company, city and dates. Give 3 to 5 bullets per role, each with a result and a number. Describe impact, not duties.',
      blocks: [
        {
          kind: 'entry',
          title: 'Senior Software Engineer | Sample Tech Pvt Ltd, Bangalore',
          sub: 'Jun 2022 - Present (3 years 6 months)',
          bullets: [
            'Led migration of a payments monolith to 12 microservices, saving 30% in monthly cloud cost.',
            'Reduced average API response time from 800 ms to 480 ms (40%) with caching and query tuning.',
            'Mentored 4 junior engineers and ran weekly code reviews, cutting production bugs by 25%.',
            'Set up CI/CD with Jenkins and Docker, reducing deploy time from 40 to 8 minutes.',
          ],
        },
        {
          kind: 'entry',
          title: 'Software Engineer | Sample Soft Solutions, Chennai',
          sub: 'Jul 2019 - May 2022 (2 years 11 months)',
          bullets: [
            'Built payment and refund APIs in Spring Boot used by 200,000+ customers.',
            'Wrote JUnit tests that raised code coverage from 45% to 80%.',
            'Delivered 15+ features with product managers across 8 sprints.',
          ],
        },
      ],
    },
    {
      page: 2,
      heading: 'Key Projects',
      tip: 'Pick 2 or 3 projects that match the job. Give the tech used, your role and one result. Add a link if the code is public.',
      blocks: [
        {
          kind: 'entry',
          title: 'Payments Platform',
          sub: 'Java, Spring Boot, Kafka, AWS | Team of 5 (tech lead)',
          bullets: [
            'Designed event-driven payment flow handling 50,000 transactions a day.',
            'Added retry and dead-letter queues, bringing failed payments down by 60%.',
          ],
        },
        {
          kind: 'entry',
          title: 'Fraud Alert Service',
          sub: 'Spring Boot, Redis, MySQL | Solo developer',
          bullets: [
            'Built rule-based alerts that flagged suspicious payments within 2 seconds.',
            'Cut manual review time for the risk team by 35%.',
          ],
        },
      ],
    },
    {
      page: 2,
      heading: 'Key Achievements',
      tip: 'Optional. Use it for your 2 or 3 biggest wins so a recruiter sees them without reading every role.',
      blocks: [{ kind: 'list', items: [
        'Employee of the Year 2023 for the microservices migration.',
        'Speaker at an internal engineering summit on API performance.',
      ] }],
    },
    {
      page: 2,
      heading: 'Education and Certifications',
      tip: 'At this level, education goes at the bottom. Write certification names in full, such as "AWS Certified Solutions Architect - Associate".',
      blocks: [
        { kind: 'entry', title: 'B.Tech in Information Technology | Sample Institute of Technology', sub: '2015 - 2019', bullets: [] },
        { kind: 'entry', title: 'AWS Certified Solutions Architect - Associate', sub: '2023', bullets: [] },
      ],
    },
  ],
}

export default sampleExperiencedIT