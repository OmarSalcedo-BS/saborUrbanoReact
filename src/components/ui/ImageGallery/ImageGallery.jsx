import { motion } from 'framer-motion'

const ImageGallery = ({ images, className = '' }) => {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ${className}`}>
      {images.map((image, index) => (
        <motion.div
          key={index}
          className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg"
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.5, 
            delay: index * 0.1,
            hover: { duration: 0.3 }
          }}
        >
          <div className="aspect-square overflow-hidden">
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              loading="lazy"
            />
          </div>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
            <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
              <i className="fab fa-instagram text-3xl mb-2 animate-bounce"></i>
              <p className="text-sm font-medium">{image.caption}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default ImageGallery