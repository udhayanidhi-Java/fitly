import sampleFresherNonIT from './sampleFresherNonIT'
import sampleExperiencedIT from './sampleExperiencedIT'
import sampleExperiencedNonIT from './sampleExperiencedNonIT'
import sampleCreative from './sampleCreative'

const sampleFresherIT = {
  id: 'fresher-it',
  name: 'Fresher IT',
  header: {
    name: 'ARJUN KUMAR',
    contact: ['+91 90000 00000', 'arjun.kumar@example.com', 'linkedin.com/in/arjun-kumar', 'github.com/arjun-sample', 'Chennai'],
    tip: 'Put contact details in the page body, not in a header or footer. Many ATS tools skip headers and footers. Use a professional email and add GitHub for tech roles.',
  },
  sections: [
    {
      heading: 'Summary',
      tip: 'Two to four lines. Name your degree, year, main skills and the exact role you want. Reuse words from the job description.',
      blocks: [{ kind: 'text', text: '2026 B.E. graduate and Java developer with solid object-oriented programming, REST API and SQL skills, trained through a Java Full Stack course and built around real projects. Built a Spring Boot REST API with JWT authentication and input validation. Seeking an Associate Software Engineer role.' }],
    },
    {
      heading: 'Technical Skills',
      tip: 'Group skills by category and write each name exactly as job posts do ("Spring Boot", not "SpringBoot"). ATS matches these words directly.',
      blocks: [{ kind: 'list', items: [
        'Languages: Java (OOP, Collections, Exception Handling), SQL, JavaScript',
        'Backend: REST APIs, JSON, Spring Boot, Spring Security (JWT), JDBC, Servlets',
        'Databases: MySQL, PostgreSQL',
        'Tools: Git/GitHub, Maven, Postman, Docker (basics), JUnit 5 (basics)',
      ] }],
    },
    {
      heading: 'Projects',
      tip: 'For freshers, projects are your experience. Give each one a title, the tech used, and 2 to 3 bullets that start with action verbs and include numbers.',
      blocks: [
        {
          kind: 'entry',
          title: 'Task Tracker: Task and Team Management App',
          sub: 'Spring Boot, MySQL, JWT, React | github.com/arjun-sample/task-tracker',
          bullets: [
            'Built a full stack web app with Spring Boot, MySQL and React, exposing 8 REST endpoints for users, tasks and reports.',
            'Implemented JWT authentication with BCrypt password hashing and per-user data ownership checks.',
            'Added request validation and safe error responses, and tested the main flows with Postman.',
          ],
        },
        {
          kind: 'entry',
          title: 'Library Management System',
          sub: 'Java, JDBC, PostgreSQL | github.com/arjun-sample/library-system',
          bullets: [
            'Built a console CRUD application for books and members with input validation.',
            'Designed the PostgreSQL schema and used the DAO pattern to separate database logic from business logic.',
          ],
        },
      ],
    },
    {
      heading: 'Training',
      tip: 'Label training honestly as training, not employment. Recruiters trust clear labels, and ATS still picks up the skills listed.',
      blocks: [{
        kind: 'entry',
        title: 'Java Full Stack Developer Course | Sample Institute, Chennai',
        sub: 'Jan - Jul 2026 (structured course, not employment)',
        bullets: [
          'Covered the full SDLC, Core Java, Advanced Java, OOP, Collections and Multithreading.',
          'Wrote SQL queries with MySQL and PostgreSQL, and built Servlet and MVC applications.',
        ],
      }],
    },
    {
      heading: 'Education',
      tip: 'Use the standard heading "Education". Write degree, college, years and CGPA on clear lines so ATS can read your graduation year.',
      blocks: [{ kind: 'entry', title: 'B.E. in Computer Science and Engineering | Sample Engineering College', sub: '2022 - 2026 | CGPA 8.0 / 10', bullets: [] }],
    },
  ],
}

export const resumeSamples = [
  sampleFresherIT,
  sampleFresherNonIT,
  sampleExperiencedIT,
  sampleExperiencedNonIT,
  sampleCreative,
]

export const getSample = (id) => resumeSamples.find((r) => r.id === id)