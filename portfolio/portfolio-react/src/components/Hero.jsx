import { motion } from 'framer-motion'
import { Rocket, FolderOpen, Mail } from 'lucide-react'

const Hero = () => {
  const techBadges = ['Java', 'Python', 'React', 'AWS', 'Kubernetes']

  const scrollToSection = (e, href) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      const offset = 80
      const elementPosition = element.offsetTop - offset
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 hero-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-block"
          >
            <Rocket className="w-20 h-20 text-accent-primary animate-float" />
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 gradient-text"
          >
            Anjan Phani Raj Narla
          </motion.h1>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-600 dark:text-gray-300 mb-6"
          >
            AI-Driven Software Engineer
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-lg text-gray-500 dark:text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Building innovative products with modern full-stack and microservices architecture.
            Specializing in intelligent, user-centric solutions that drive business growth.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, '#projects')}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-accent-primary text-white rounded-lg font-semibold hover:bg-accent-hover transform hover:-translate-y-1 transition-all shadow-lg hover:shadow-xl"
            >
              <FolderOpen className="w-5 h-5" />
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-transparent border-2 border-gray-300 dark:border-gray-700 rounded-lg font-semibold hover:border-accent-primary hover:text-accent-primary transform hover:-translate-y-1 transition-all"
            >
              <Mail className="w-5 h-5" />
              Get in Touch
            </a>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap gap-3 justify-center"
          >
            {techBadges.map((badge, index) => (
              <motion.span
                key={badge}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.1, backgroundColor: '#8b5cf6', color: '#ffffff' }}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-semibold text-gray-700 dark:text-gray-300 cursor-default transition-colors"
              >
                {badge}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero