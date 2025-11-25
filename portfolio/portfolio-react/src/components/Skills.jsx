import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code, Terminal, Layers, Sparkles, Cloud, Database, Settings } from 'lucide-react'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const skillCategories = [
    {
      icon: Terminal,
      title: 'Programming Languages',
      skills: ['Python', 'Java', 'Kotlin', 'Swift', 'JavaScript', 'TypeScript', 'HTML5', 'CSS', 'Dart']
    },
    {
      icon: Layers,
      title: 'Frameworks & Libraries',
      skills: ['Spring Boot', 'FastAPI', 'Django', 'React', 'Next.js', 'Vue.js', 'Express.js', 'SwiftUI', 'Android', 'iOS', 'Flutter', 'React Native', 'LangGraph', 'Twilio']
    },
    {
      icon: Sparkles,
      title: 'AI & LLM Tools',
      skills: ['Gemini', 'OpenAI Whisper', 'ElevenLabs', 'Generative AI APIs']
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      skills: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Jenkins', 'Travis CI', 'Firebase', 'Vercel', 'Supabase']
    },
    {
      icon: Database,
      title: 'Databases & Messaging',
      skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka']
    },
    {
      icon: Settings,
      title: 'Tools & Practices',
      skills: ['Git', 'JIRA', 'Postman', 'JUnit', 'JMeter', 'Selenium', 'Agile & Scrum', 'DDD', 'Microservices', 'Event-Driven Architecture', 'RESTful API Design', 'CI/CD']
    }
  ]

  return (
    <section id="skills" className="py-20 bg-white dark:bg-[#0f0f10]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Code className="w-12 h-12 text-accent-primary mx-auto mb-4" />
          <h2 className="text-4xl font-bold">Technical Skills</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white dark:bg-[#1a1a1d] border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <category.icon className="w-7 h-7 text-accent-primary" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: index * 0.1 + idx * 0.03 }}
                    whileHover={{ scale: 1.1, y: -4, backgroundColor: '#8b5cf6', color: '#ffffff' }}
                    className="px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-300 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills