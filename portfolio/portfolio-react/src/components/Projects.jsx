import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FolderOpen, PhoneCall, Map, CheckCircle } from 'lucide-react'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const projects = [
    {
      icon: PhoneCall,
      title: 'Avery',
      description: 'Call-based in-car voice assistant with telephony-first interface where inbound/outbound PSTN calls connect drivers to Avery via Twilio, enabling full-duplex real-time audio through a custom Voice Gateway.',
      features: [
        'Real-time speech stack with VAD, streaming ASR for live transcription, and streaming TTS for natural responses',
        'Conversation Orchestrator using LangGraph and Gemini LLM for dialogue flow and intent detection',
        'Modular Skill Layer with microservices for Email, Calendar, Navigation, News, and Bookings',
        'Integrated external service connectors with OAuth-based authentication for secure data access',
        'Gemini-powered reasoning pipeline for summarization and personalized response composition'
      ],
      tech: ['LangGraph', 'Gemini', 'Twilio', 'WebRTC', 'ElevenLabs', 'Kubernetes', 'Redis']
    },
    {
      icon: Map,
      title: 'Road Ratings',
      description: 'Rider-first navigation system enabling motorcyclists to discover, curate, and navigate rated road segments with personalized guidance and offline reliability.',
      features: [
        'Geospatial data model centered around Road Segments ensuring accurate mapping and query performance',
        'Custom routing algorithms with OSRM to generate gap-free, preference-aware routes',
        'Integrated Supabase backend with fine-grained row-level security and real-time synchronization',
        'Clean, modular backend architecture following SOLID principles and Clean Architecture',
        'Offline-first capabilities with pre-download of maps, routes, and ratings for disconnected riding'
      ],
      tech: ['Next.js', 'Firebase', 'Supabase', 'Vercel', 'OSRM']
    }
  ]

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-[#1a1a1d]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <FolderOpen className="w-12 h-12 text-accent-primary mx-auto mb-4" />
          <h2 className="text-4xl font-bold">Featured Projects</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -12, scale: 1.02 }}
              className="bg-white dark:bg-[#0f0f10] border border-gray-200 dark:border-gray-800 rounded-xl p-8 shadow-sm hover:shadow-2xl transition-all"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-xl flex items-center justify-center mb-6">
                <project.icon className="w-9 h-9 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">{project.description}</p>

              <div className="mb-6">
                <h4 className="flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  <CheckCircle className="w-5 h-5 text-accent-primary" />
                  Key Features:
                </h4>
                <ul className="space-y-2">
                  {project.features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: index * 0.2 + idx * 0.1 }}
                      className="flex gap-3 text-sm text-gray-600 dark:text-gray-300 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-primary mt-2 flex-shrink-0"></span>
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: index * 0.2 + idx * 0.05 }}
                    whileHover={{ scale: 1.1, backgroundColor: '#8b5cf6', color: '#ffffff' }}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-xs font-semibold text-gray-700 dark:text-gray-300 transition-colors"
                  >
                    {tech}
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

export default Projects