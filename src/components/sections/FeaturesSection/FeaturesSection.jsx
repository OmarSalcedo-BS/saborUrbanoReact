import { motion } from 'framer-motion'
import Card from '../../ui/Card/Card'

const FeaturesSection = () => {
  const features = [
    {
      icon: 'fas fa-star',
      title: 'Calidad Premium',
      description: 'Ingredientes frescos y de la más alta calidad en cada preparación.',
      color: 'text-yellow-500'
    },
    {
      icon: 'fas fa-clock',
      title: 'Servicio Rápido',
      description: 'Preparamos tu pedido en tiempo récord sin comprometer la calidad.',
      color: 'text-blue-500'
    },
    {
      icon: 'fas fa-motorcycle',
      title: 'Domicilios',
      description: 'Llevamos el sabor urbano hasta la comodidad de tu hogar 😊.',
      color: 'text-green-500'
    }
  ]

  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            ¿Por qué elegir Sabor Urbano?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center h-full">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center border-2 border-primary shadow-lg"
                >
                  <i className={`${feature.icon} text-3xl ${feature.color}`}></i>
                </motion.div>
                
                <h3 className="text-2xl font-bold text-secondary mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection