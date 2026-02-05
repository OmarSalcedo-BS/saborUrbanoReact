import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../../components/ui/Button/Button'

const Menu = () => {
  const [isLoading, setIsLoading] = useState(true)

  const handlePdfLoad = () => {
    setIsLoading(false)
  }

  const handlePdfError = () => {
    setIsLoading(false)
  }

  return (
    <main className="min-h-screen bg-light">
      {/* Hero Section - Extended to cover header area */}
      <section className="bg-gradient-to-r from-primary to-accent text-white min-h-screen flex items-center justify-center relative">
        <div className="container-custom text-center relative z-10 pt-24 pb-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Nuestro Menú
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto mb-8"
          >
            Descubre todos nuestros deliciosos platos y bebidas
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              variant="whatsapp"
              size="lg"
              href="https://wa.me/573245022369"
              target="_blank"
              className="shadow-xl"
            >
              <i className="fab fa-whatsapp mr-2"></i>
              Hacer Pedido
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              href="/menu.pdf"
              target="_blank"
              className="bg-white/90 backdrop-blur-sm shadow-xl border-white text-secondary hover:bg-white hover:text-primary"
            >
              <i className="fas fa-download mr-2"></i>
              Descargar Menú
            </Button>
          </motion.div>
        </div>
      </section>

      {/* PDF Viewer Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Loading State */}
            {isLoading && (
              <div className="flex items-center justify-center h-96 bg-cream">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-neutral-600">Cargando menú...</p>
                </div>
              </div>
            )}

            {/* PDF Embed */}
            <div className={`${isLoading ? 'hidden' : 'block'}`}>
              <iframe
                src="/menu.pdf#toolbar=1&navpanes=0&scrollbar=1"
                width="100%"
                height="800"
                style={{ border: 'none' }}
                title="Menú Sabor Urbano"
                onLoad={handlePdfLoad}
                onError={handlePdfError}
                className="w-full"
              />
            </div>

            {/* Fallback for mobile or unsupported browsers */}
            <div className="p-8 text-center bg-cream border-t">
              <p className="text-neutral-600 mb-4">
                ¿No puedes ver el menú? 
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="primary"
                  href="/menu.pdf"
                  target="_blank"
                >
                  <i className="fas fa-external-link-alt mr-2"></i>
                  Abrir en Nueva Pestaña
                </Button>
                <Button
                  variant="secondary"
                  href="/menu.pdf"
                  download="menu-sabor-urbano.pdf"
                >
                  <i className="fas fa-download mr-2"></i>
                  Descargar PDF
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-clock text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">Horarios</h3>
              <p className="text-neutral-600">
                Lun - Dom<br />
                11:00 AM - 10:00 PM
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fab fa-whatsapp text-2xl text-green-500"></i>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">Pedidos</h3>
              <p className="text-neutral-600">
                Haz tu pedido por<br />
                WhatsApp
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-motorcycle text-2xl text-blue-500"></i>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">Domicilios</h3>
              <p className="text-neutral-600">
                Entrega hasta<br />
                las 11:00 PM
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="urban-gradient text-white section-padding">
        <div className="container-custom text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            ¿Ya decidiste qué pedir?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-cream mb-8 max-w-2xl mx-auto"
          >
            Contáctanos por WhatsApp y te ayudamos con tu pedido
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
              href="https://wa.me/573245022369?text=¡Hola! Vi el menú y me gustaría hacer un pedido"
              target="_blank"
              className="shadow-2xl pulse-glow"
            >
              <i className="fab fa-whatsapp mr-3 text-2xl"></i>
              Hacer Pedido por WhatsApp
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Menu