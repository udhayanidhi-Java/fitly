import atsFresher from './atsFresher'
import keywords from './keywords'
import rolesFresherIT from './rolesFresherIT'
import rolesFresherNonIT from './rolesFresherNonIT'
import rolesExperiencedIT from './rolesExperiencedIT'
import rolesExperiencedNonIT from './rolesExperiencedNonIT'
import rolesCreative from './rolesCreative'
import interviewFresherIT from './interviewFresherIT'
import resumeTemplates from './resumeTemplates'

export const guides = [
  atsFresher,
  keywords,
  rolesFresherIT,
  rolesFresherNonIT,
  rolesExperiencedIT,
  rolesExperiencedNonIT,
  rolesCreative,
  interviewFresherIT,
  resumeTemplates,
]

export const getGuide = (slug) => guides.find((g) => g.slug === slug)