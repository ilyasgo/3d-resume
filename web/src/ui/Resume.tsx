import { motion } from 'framer-motion'
import { FOCUS_POINTS } from '../data/focusPoints'

interface ResumeGroup {
  heading: string
  items: string[]
}

interface ResumeEntry {
  period: string
  place: string
  role?: string
  points?: string[]
  groups?: ResumeGroup[]
}

const RESUME: { title: string; entries: ResumeEntry[] } = {
  title: 'Resume',
  entries: [
    {
      period: 'January 2022 to June 2026',
      place: 'Sint-Paulusschool',
      role: 'VWO · Natural Sciences',
    },
    {
      period: 'June 2026 to June 2028',
      place: 'Sint-Paulusschool',
      role: 'VWO · Business-Support Informatics Sciences',
    },
    {
      period: 'March 2025 to Present',
      place: 'NextMealAI',
      role: 'Founder & Lead Developer',
      points: [
        'AI-driven meal planner with personalized weekly menus, recipes, nutritional values, and shopping lists.',
        'Supports translations and both metric and imperial measurement units.',
        'Trains and optimizes AI models for smart meal recommendations based on user preferences and ratings.',
        'Manages the database, user interactions, premium features, advertising integration, and subscription options.',
      ],
    },
    {
      period: 'November 2026 to Present',
      place: 'Bobbel',
      role: 'Founder & Lead Developer',
      points: [
        'Safe browser for children aged 3 to 12, for schools in West Flanders.',
        'Age groups: Mini (3-5), Kids (6-9), and Junior (10-12), with a parent panel and classroom mode.',
        'No ads, no tracking, and no data about children; only approved websites.',
      ],
    },
    {
      period: 'Current focus',
      place: 'Machine Learning & Business Informatics',
      role: 'AI · Data Analysis · App Development',
      points: ['Practical, scalable, and continuously optimized solutions.'],
      groups: [
        { heading: 'Top Skills', items: ['Mathematics', 'Java', 'Python', 'Machine Learning'] },
        {
          heading: 'Languages',
          items: [
            'English: Full Professional',
            'Dutch: Native or Bilingual',
            'German: Elementary',
            'French: Professional Working',
          ],
        },
        {
          heading: 'Certifications',
          items: [
            'Project: Deep Agents',
            'Introduction to Model Context Protocol',
            'Certificate of completion: Claude 101',
            'Google Analytics Certification',
          ],
        },
      ],
    },
  ],
}

// The five résumé entries stay in the same order as the GLB focus nodes.
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">{group.heading}</div>
      <ul className="tl-points">
        {group.items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((point, pointIndex) => (
              <li key={pointIndex}>{point}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups?.map((group, groupIndex) => <Group key={groupIndex} group={group} />)}
      </div>
    </motion.div>
  )
}

export default function Resume() {
  const data = RESUME
  return (
    <section className="resume" lang="en">
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((entry, index) => (
          <Entry key={index} entry={entry} index={index} />
        ))}
      </div>
    </section>
  )
}
