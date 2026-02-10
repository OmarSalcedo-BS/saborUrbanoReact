import { useState } from 'react'
import { motion } from 'framer-motion'
import Card from '../../components/ui/Card/Card'
import Button from '../../components/ui/Button/Button'

const Contact = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    mensaje: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí podrías integrar con un servicio de email
    alert('¡Mensaje enviado! Gracias por contactarnos, te responderemos pronto.')
    setFormData({ nombre: '', correo: '', mensaje: '' })
  }

  const contactInfo = [
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Dirección',
      content: 'Calle 48DD # 99CC-31, Medellín, Colombia'
    },
    {
      icon: 'fas fa-phone',
      title: 'Teléfono',
      content: '+57 324 502 23 69'
    },
    {
      icon: 'fas fa-envelope',
      title: 'Correo electrónico',
      content: 'contacto@saborurbano.com'
    },
    {
      icon: 'fas fa-clock',
      title: 'Horarios',
      content: 'Viernes - Domingo: 06:00 pm - 12:00 AM\nDomicilio hasta las: 11:00 PM'
    }
  ]

  return (
    <main>
      {/* Hero Section - Extended to cover header area */}
      <section className="bg-gradient-to-r from-primary to-accent text-white min-h-screen flex items-center justify-center relative">
        <div className="container-custom text-center relative z-10 pt-24 pb-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Contáctanos
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Estamos aquí para ayudarte con tus pedidos o cualquier consulta
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-secondary mb-8">Información de contacto</h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-4"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className={`${info.icon} text-primary text-xl`}></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-secondary mb-1">{info.title}</h4>
                      <p className="text-neutral-600 whitespace-pre-line">{info.content}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card>
                <h2 className="text-3xl font-bold text-secondary mb-6">Envíanos un mensaje</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="nombre" className="block text-sm font-medium text-neutral-700 mb-2">
                      Nombre
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleInputChange}
                      placeholder="Tu nombre completo"
                      required
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
                    />
                  </div>

                  <div>
                    <label htmlFor="correo" className="block text-sm font-medium text-neutral-700 mb-2">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      id="correo"
                      name="correo"
                      value={formData.correo}
                      onChange={handleInputChange}
                      placeholder="tu@correo.com"
                      required
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
                    />
                  </div>

                  <div>
                    <label htmlFor="mensaje" className="block text-sm font-medium text-neutral-700 mb-2">
                      Mensaje
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleInputChange}
                      rows="5"
                      placeholder="Escribe tu mensaje aquí..."
                      required
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200 resize-vertical"
                    ></textarea>
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Enviar mensaje
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social & WhatsApp Section */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="text-center">
                <h3 className="text-2xl font-bold text-secondary mb-4">Síguenos en redes sociales</h3>
                <div className="flex justify-center space-x-4">
                  <Button
                    variant="primary"
                    href="https://www.instagram.com/saborurbano219"
                    target="_blank"
                    className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                  >
                    <i className="fab fa-instagram mr-2"></i>
                    Instagram
                  </Button>
                  <Button
                    variant="primary"
                    href="#"
                    target="_blank"
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <i className="fab fa-facebook-f mr-2"></i>
                    Facebook
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* WhatsApp */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center">
                <h3 className="text-2xl font-bold text-secondary mb-4">Escríbenos por WhatsApp</h3>
                <p className="text-neutral-600 mb-6">
                  Haz tus pedidos o consultas al instante a través de nuestro canal de atención directa.
                </p>
                <Button
                  variant="whatsapp"
                  size="lg"
                  href="https://wa.me/573245022369"
                  target="_blank"
                  className="pulse-glow"
                >
                  <i className="fab fa-whatsapp mr-2"></i>
                  Contactar por WhatsApp
                </Button>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h3 className="text-3xl font-bold text-secondary mb-4">Encuéntranos fácilmente</h3>
            <p className="text-lg text-neutral-600">
              Visítanos en nuestra sede principal o realiza tu pedido para recoger.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-2xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8359.642280527743!2d-75.62042407609331!3d6.264134178218224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e44296439f20da3%3A0xedc2fb31aef30322!2sCl%2048DD%2C%20Medell%C3%ADn%2C%20San%20Javier%2C%20Medell%C3%ADn%2C%20Antioquia!5e0!3m2!1sen!2sco!4v1759802184749!5m2!1sen!2sco"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Sabor Urbano"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Contact
