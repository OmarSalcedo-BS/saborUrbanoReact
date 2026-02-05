import { motion } from 'framer-motion'
import Button from '../../ui/Button/Button'

const CTASection = () => {
  return (
    <section className="relative urban-gradient text-white section-padding overflow-hidden">
      {/* Top Gradient */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-cream to-transparent"></div>
      
      <div className="container-custom text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          ¿Listo para una experiencia única?
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-xl text-cream mb-8 max-w-2xl mx-auto"
        >
          ¿Qué espera, pues? Arme el parche y pida sin pena.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Button
            variant="whatsapp"
            size="xl"
            href="https://wa.me/573245022369"
            target="_blank"
            className="shadow-2xl"
          >
            <i className="fab fa-whatsapp mr-3 text-2xl"></i>
            Ordena por WhatsApp
          </Button>
        </motion.div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-primary rounded-full"></div>
        <div className="absolute top-32 right-20 w-16 h-16 border-2 border-primary rounded-full"></div>
        <div className="absolute bottom-20 left-32 w-12 h-12 border-2 border-primary rounded-full"></div>
        <div className="absolute bottom-32 right-10 w-24 h-24 border-2 border-primary rounded-full"></div>
      </div>
    </section>
  )
}

export default CTASection