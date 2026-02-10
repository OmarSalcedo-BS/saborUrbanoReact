import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="urban-gradient text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-primary mb-4">Sabor Urbano</h3>
            <p className="text-cream leading-relaxed">
              Deliciosas hamburguesas gourmet y comida rápida de alta calidad. 
              Sabores únicos que conquistan cualquier paladar.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="https://www.instagram.com/saborurbano219"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl text-cream hover:text-primary transition-colors duration-300"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram"></i>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: -5 }}
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl text-cream hover:text-primary transition-colors duration-300"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-primary mb-4">Contáctanos</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <i className="fas fa-phone text-primary"></i>
                <span className="text-cream">+57 324 502 23 69</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-map-marker-alt text-primary"></i>
                <span className="text-cream">Calle 48DD # 99CC-31</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-clock text-primary"></i>
                <div className="text-cream">
                  <div>Viernes - Domingo: 06:00 PM - 12:00 AM</div>
                  <div className="text-sm">Domicilio hasta las: 11:00 PM</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-primary mb-4">Enlaces Rápidos</h3>
            <div className="space-y-2">
              <a href="/" className="block text-cream hover:text-primary transition-colors duration-300">
                Inicio
              </a>
              <a href="/menu" className="block text-cream hover:text-primary transition-colors duration-300">
                Menú
              </a>
              <a href="/nosotros" className="block text-cream hover:text-primary transition-colors duration-300">
                Nosotros
              </a>
              <a href="/contacto" className="block text-cream hover:text-primary transition-colors duration-300">
                Contacto
              </a>
              <a 
                href="https://wa.me/573245022369" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block text-cream hover:text-primary transition-colors duration-300"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-neutral-700 mt-12 pt-8 text-center"
        >
          <p className="text-neutral-400">
            &copy; {currentYear} Sabor Urbano. Todos los derechos reservados.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
