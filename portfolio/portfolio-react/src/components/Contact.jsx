import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Linkedin, Github } from 'lucide-react'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: 'anjan.us2023@gmail.com',
      href: 'mailto:anjan.us2023@gmail.com'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/anjan-narla',
      href: 'https://linkedin.com/in/anjan-narla'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/anjan713',
      href: 'https://github.com/anjan713'
    }
  ]

  return (
    <section id="contact" className="py-20 bg-white dark:bg-[#0f0f10]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Mail className="w-12 h-12 text-accent-primary mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {contactLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex items-center gap-6 p-6 bg-white dark:bg-[#1a1a1d] border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm hover:shadow-lg hover:border-accent-primary transition-all"
            >
              <link.icon className="w-8 h-8 text-accent-primary flex-shrink-0" />
              <div className="text-left">
                <span className="block text-sm font-semibold text-gray-500 dark:text-gray-400 mb-1">{link.label}</span>
                <span className="block text-lg font-semibold text-gray-900 dark:text-gray-100">{link.value}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact