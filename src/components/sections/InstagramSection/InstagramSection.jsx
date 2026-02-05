import { motion } from 'framer-motion'
import ImageGallery from '../../ui/ImageGallery/ImageGallery'
import Button from '../../ui/Button/Button'

const InstagramSection = () => {
  const instagramImages = [
    {
      src: '/images/productos/HamburguesaRecortda.jpg',
      alt: 'Hamburguesa gourmet Sabor Urbano',
      caption: 'Burguers como nos gustan'
    },
    {
      src: '/images/productos/Grani.jpg',
      alt: 'Hamburguesa con papas',
      caption: '¿Papas? ¡Que no falten!'
    },
    {
      src: '/images/productos/AlitasConPapasRcortada.jpg',
      alt: 'Alitas con papas',
      caption: 'Alitas, cogéles el sabor 😉'
    },
    {
      src: '/images/productos/Perro.jpg',
      alt: 'Perros calientes',
      caption: 'Chimbas de perr@s'
    },
    {
      src: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=400&fit=crop&crop=center',
      alt: 'Carnes a la parrilla',
      caption: 'Carnes, Jugositas 🫣'
    },
    {
      src: '/images/productos/Productoextra.jpg',
      alt: 'Patacones con todo',
      caption: 'Patacon !Si Señor¡'
    },
    {
      src: '/images/productos/CoctelRecortada.jpg',
      alt: 'Deliciosos cócteles',
      caption: 'Bebidas ¿Ya probó los cócteles?'
    },
    {
      src: '/images/productos/Productoextra.jpg',
      alt: 'Y más',
      caption: 'Y más, pregunte por lo que no vea'
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-cream to-light">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            Síguenos en Instagram
          </h2>
          <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
            No se pierda ni una, pues. Manténgase al día de nuestras últimas 
            creaciones y promociones.
          </p>
          
          <Button
            variant="primary"
            href="https://www.instagram.com/saborurbano219"
            target="_blank"
            className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 hover:from-pink-600 hover:via-red-600 hover:to-yellow-600 shadow-2xl text-white"
          >
            <i className="fab fa-instagram mr-2 text-xl"></i>
            saborurbano219
          </Button>
        </motion.div>

        {/* Instagram Gallery */}
        <ImageGallery images={instagramImages} className="mb-12" />

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-2xl text-center border border-primary/10"
        >
          <p className="text-lg text-secondary mb-4 font-semibold">
            ¡Etiquétanos en tus fotos y haz parte de nuestra galería!
          </p>
          <div className="inline-block gold-gradient text-white px-6 py-3 rounded-lg font-bold text-sm tracking-wide shadow-lg">
            #SaborUrbano #BurgersLovers #ComidaUrbana
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default InstagramSection