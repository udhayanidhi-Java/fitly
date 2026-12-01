const atsFresher = {
  slug: 'ats-resume-for-freshers',
  title: 'How to build an ATS-friendly resume as a fresher',
  audience: 'fresher',
  summary: 'ATS software reads your resume before a human does. Make it easy to read.',
  sections: [
    {
      heading: 'What an ATS actually does',
      points: [
        'It turns your PDF into plain text and looks for skills, job titles, education and dates.',
        'It is like a security guard reading your ID card: if the card is messy, you wait outside.',
        'A clean, simple layout matters more than fancy design.',
      ],
    },
    {
      heading: 'Layout rules',
      points: [
        'Use one column. Two-column layouts and tables often get read in the wrong order.',
        'Use a standard font such as Calibri, Arial or Times New Roman, size 10 to 12.',
        'Keep it to one page as a fresher.',
        'Avoid photos, icons, skill bars and graphics. ATS cannot read them.',
        'Save as a text-based PDF (not a scanned image). Name it like Name_Role.pdf.',
      ],
    },
    {
      heading: 'Headings to use',
      points: [
        'Use plain names: Summary, Skills, Projects, Education, Certifications.',
        'Fancy titles like "My Journey" confuse the software.',
        'Put your email, phone and LinkedIn or GitHub in the main body, not in the page header.',
      ],
    },
    {
      heading: 'What to put first as a fresher',
      points: [
        'Order: Summary, Skills, Projects, Education, Certifications.',
        'Projects are your experience. Give each one a name, the tech stack and what it does.',
        'Write results where you can, for example "Built a REST API with Spring Boot and MySQL".',
        'Add internships, hackathons and college events if you have them.',
      ],
    },
    {
      heading: 'Common mistakes',
      points: [
        'Skills written differently from the job description (for example "JS" only, when the job says "JavaScript").',
        'Dates in many formats. Pick one, like Jun 2025 to Aug 2025.',
        'A long paragraph instead of short bullet points.',
        'Same resume sent to every job. Adjust your skills and keywords each time.',
      ],
    },
  ],
}

export default atsFresher