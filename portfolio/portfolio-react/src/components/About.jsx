import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { User, GraduationCap, MapPin, Award } from 'lucide-react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const highlights = [
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'M.S in General Engineering\nSan Jose State University'
    },
    {
      icon: MapPin,
      title: 'Location',
      description: 'San Jose, CA'
    },
    {
      icon: Award,
      title: 'Certification',
      description: 'GCP Associate Cloud Engineer'
    }
  ]

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-[#1a1a1d]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <User className="w-12 h-12 text-accent-primary mx-auto mb-4" />
          <h2 className="text-4xl font-bold">About Me</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6 leading-relaxed">
            AI-driven Software Engineer with a proven track record of building and scaling innovative
            products. Passionate educator and builder specializing in leveraging modern full-stack and
            microservices architecture to create intelligent, user-centric solutions that drive business
            growth.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            Skilled in Java, Python, and React, with hands-on experience in Domain-Driven Design (DDD) and
            Event-Driven Architecture. Eager to apply a results-oriented mindset to solve complex challenges
            and contribute to hyper-growth environments.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="flex gap-4 p-6 bg-white dark:bg-[#0f0f10] border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all"
              >
                <item.icon className="w-8 h-8 text-accent-primary flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-line">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About