import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase } from 'lucide-react'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const experiences = [
    {
      title: 'Instructional Student Assistant',
      company: 'San Jose State University',
      period: 'Oct 2024 - Dec 2024',
      responsibilities: [
        'Created and delivered a course curriculum on Web Development, providing mentorship and support to over 50 students.',
        'Held regular office hours to help students debug a wide array of technical problems, demonstrating strong problem-solving and communication skills.',
        'Acted as a teaching assistant for the Web UI & Design course, guiding students on best practices in HTML, CSS, JavaScript, and React.'
      ]
    },
    {
      title: 'Software Engineer',
      company: 'Capgemini',
      period: 'Jun 2021 - Jul 2023',
      responsibilities: [
        'Built a serverless, event-driven email marketing platform on AWS Lambda, S3, and Step Functions, achieving 99.9% uptime.',
        'Developed new customer-facing features using React and Spring Boot, working with a cross-functional team to deliver high-quality code.',
        'Developed a Pub/Sub architecture using Redis and Spring Boot, enabling decoupled communication between microservices, which improved system scalability by 30% and reduced inter-service latency by 25%.',
        'Implemented performance and load testing for Spring Boot RESTful web services using Apache JMeter.',
        'Collaborated in an agile development environment, contributing to sprint planning, daily standups, and code reviews.',
        'Applied 12-factor app principles and environment variable management for secure configuration handling across environments.'
      ]
    }
  ]

  return (
    <section id="experience" className="py-20 bg-white dark:bg-[#0f0f10]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Briefcase className="w-12 h-12 text-accent-primary mx-auto mb-4" />
          <h2 className="text-4xl font-bold">Work Experience</h2>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800 hidden md:block"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-0 md:pl-12 mb-12 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="hidden md:block absolute left-[-7px] top-0 w-4 h-4 rounded-full bg-accent-primary border-4 border-white dark:border-[#0f0f10]"></div>

              <motion.div
                whileHover={{ scale: 1.02, x: 4 }}
                className="bg-white dark:bg-[#1a1a1d] border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{exp.title}</h3>
                    <h4 className="text-lg font-semibold text-accent-primary">{exp.company}</h4>
                  </div>
                  <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full whitespace-nowrap w-fit">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-3">
                  {exp.responsibilities.map((resp, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: index * 0.2 + idx * 0.1 }}
                      className="flex gap-3 text-gray-600 dark:text-gray-300 leading-relaxed"
                    >
                      <span className="w-2 h-2 rounded-full bg-accent-primary mt-2 flex-shrink-0"></span>
                      <span>{resp}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience