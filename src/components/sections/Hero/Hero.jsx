import { motion } from 'framer-motion'
import Button from '../../ui/Button/Button'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-start overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/productos/Grani.jpg)',
          backgroundPosition: 'center center'
        }}
      >
        {/* Dark Overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
        
        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom pt-20 pb-10">
        <div className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-licorice text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-bold text-primary mb-4 md:mb-6 leading-tight drop-shadow-2xl"
          >
            Sabor Urbano
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-licorice text-lg sm:text-xl md:text-3xl lg:text-5xl text-cream mb-6 md:mb-8 font-semibold italic drop-shadow-lg leading-relaxed"
          >
            Cada bocado es una experiencia y cada momento es delicioso
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-3 md:gap-4"
          >
            <Button
              variant="whatsapp"
              size="lg"
              href="https://wa.me/573245022369"
              target="_blank"
              className="shadow-2xl w-full sm:w-auto"
            >
              <i className="fab fa-whatsapp mr-2"></i>
              Ordena Ahora
            </Button>
            
            <Button
              variant="primary"
              size="lg"
              href="/menu"
              className="shadow-2xl w-full sm:w-auto"
            >
              <i className="fas fa-utensils mr-2"></i>
              Ver Menú
            </Button>
            
            <Button
              variant="secondary"
              size="lg"
              href="/nosotros"
              className="shadow-2xl w-full sm:w-auto"
            >
              Nuestra Historia
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white drop-shadow-lg"
        >
          <i className="fas fa-chevron-down text-2xl"></i>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero