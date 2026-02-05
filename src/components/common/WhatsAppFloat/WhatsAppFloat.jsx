import { motion } from 'framer-motion'

const WhatsAppFloat = () => {
  const phoneNumber = "573245022369"
  const message = "¡Hola! Me gustaría hacer un pedido en Sabor Urbano"
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:shadow-green-500/25 transition-all duration-300"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 20,
        delay: 1 
      }}
      aria-label="Chatea con nosotros por WhatsApp"
    >
      <motion.i
        className="fab fa-whatsapp text-2xl"
        animate={{ 
          rotate: [0, 10, -10, 0],
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          repeatDelay: 3
        }}
      />
      
      {/* Pulse rings */}
      <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></div>
      <div className="absolute inset-0 rounded-full bg-green-400 animate-pulse opacity-30"></div>
    </motion.a>
  )
}

export default WhatsAppFloat