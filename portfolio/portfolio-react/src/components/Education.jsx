import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, BookOpen, Award, FileText } from 'lucide-react'

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const educationData = [
    {
      icon: BookOpen,
      type: 'education',
      title: 'M.S in General Engineering',
      institution: 'San Jose State University',
      period: 'August 2023 - December 2025',
      courses: 'Web UI & Design, Smartphone Application Development, Enterprise Distributed System'
    },
    {
      icon: BookOpen,
      type: 'education',
      title: 'B.S in Computer Science Engineering',
      institution: 'BML Munjal University',
      period: 'August 2016 - May 2020',
      courses: 'Cloud Computing, Data Structures and Algorithms, Object Oriented Programming'
    },
    {
      icon: Award,
      type: 'certification',
      title: 'GCP Associate Cloud Engineer',
      institution: 'Google Cloud Platform',
      period: null,
      courses: null
    },
    {
      icon: FileText,
      type: 'publication',
      title: '"Agentic AI in Network Slicing"',
      institution: '2025 9th International Conference on Computer, Software and Modeling',
      period: '(Accepted, to appear)',
      courses: null
    }
  ]

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-[#1a1a1d]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <GraduationCap className="w-12 h-12 text-accent-primary mx-auto mb-4" />
          <h2 className="text-4xl font-bold">Education & Certifications</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white dark:bg-[#0f0f10] border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-lg flex items-center justify-center mb-4">
                <item.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">{item.title}</h3>
              <h4 className="text-lg font-semibold text-accent-primary mb-2">{item.institution}</h4>
              
              {item.period && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{item.period}</p>
              )}
              
              {item.courses && (
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  <strong>Key Courses:</strong> {item.courses}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education