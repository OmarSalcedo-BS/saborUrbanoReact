import { useState } from 'react'
import { motion } from 'framer-motion'
import Card from '../../components/ui/Card/Card'
import Modal from '../../components/ui/Modal/Modal'

const About = () => {
  const [selectedEvento, setSelectedEvento] = useState(null)
  const valores = [
    {
      icon: 'fas fa-heart',
      title: 'Pasión por la Calidad',
      description: 'Cada ingrediente es seleccionado cuidadosamente para garantizar el mejor sabor en cada bocado.'
    },
    {
      icon: 'fas fa-medal',
      title: 'Experiencia Única',
      description: 'Combinamos tradición culinaria con innovación para crear experiencias gastronómicas memorables.'
    },
    {
      icon: 'fas fa-clock',
      title: 'Servicio Rápido',
      description: 'Respetamos tu tiempo sin comprometer la calidad. Eficiencia y sabor en cada pedido.'
    },
    {
      icon: 'fas fa-users',
      title: 'Comunidad',
      description: 'Más que clientes, somos una familia unida por el amor a la buena comida.'
    }
  ]

  const eventos = [
    {
      icon: 'fas fa-film',
      title: 'Noches de Película',
      description: 'Los fines de semana organizamos noches de película. Solo nos dices qué quieres ver y nosotros organizamos la mesa. Disfruta de tu hamburguesa favorita mientras ves el mejor cine en un ambiente acogedor y familiar.',
      image: '/images/eventos/Familiar.jpg'
    },
    {
      icon: 'fas fa-futbol',
      title: 'Partidos en Pantalla Grande',
      description: '¿Tu equipo juega? Ven a verlo en nuestra pantalla grande. El ambiente perfecto para disfrutar del fútbol con la mejor comida y en buena compañía. Vive la emoción del partido mientras saboreas nuestras deliciosas hamburguesas.',
      image: '/images/eventos/PartidoFt.jpg'
    },
    {
      icon: 'fas fa-dice',
      title: 'Juegos de Mesa',
      description: 'Tenemos jueguitos para que te entretengas mientras esperas tu comida. Perfecto para compartir en familia o con amigos mientras disfrutas de nuestro ambiente acogedor. La diversión está garantizada para todas las edades.',
      image: '/images/eventos/JuegosdeMesa.jpg'
    },
    {
      icon: 'fas fa-motorcycle',
      title: 'Encuentros de Moteros',
      description: 'Nos han visitado varias caravanas de motos, llegan hasta 18 o 20 motos a conocer el negocio. Un punto de encuentro perfecto para los amantes de las dos ruedas. Sabor Urbano es el lugar ideal para hacer parada y disfrutar.',
      image: '/images/eventos/Moteros.jpg'
    }
  ]

  const stats = [
    { number: '3', text: 'Años de Experiencia' },
    { number: '2da', text: 'Mejor Hamburguesa de Medellín', subtitle: 'Según comentario en Facebook' },
    { number: '20+', text: 'Motos por Caravana', subtitle: 'Nos visitan moteros de toda la ciudad' },
    { number: '100%', text: 'Recetas Propias', subtitle: 'Incluyendo nuestra limonada cerezada' }
  ]

  return (
    <main>
      {/* Hero Section - Extended to cover header area */}
      <section className="bg-gradient-to-r from-primary to-accent text-white min-h-screen flex items-center justify-center relative">
        <div className="container-custom relative z-10 pt-24 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Nuestra Historia</h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              Descubre la pasión detrás de cada hamburguesa, la dedicación en cada plato 
              y el amor que ponemos en crear el mejor sabor urbano.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Origin Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-secondary mb-6">El Origen de Sabor Urbano</h2>
              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <p>
                  Mi historia comenzó después de un accidente laboral que me dejó con problemas en la columna 
                  y me desató miles de enfermedades. Mi esposo tenía que estar pidiendo permiso en el trabajo 
                  para acompañarme a las hospitalizaciones.
                </p>
                <p>
                  Siempre he tenido muy buena sazón para cocinar. Mi familia me decía: "Gorda, usted debería 
                  montar un negocio, usted cocina muy rico", pero nunca les paré bolas.
                </p>
                <p>
                  Vendimos nuestro apartamentito, hablé con el señor del local y así arrancamos. Con mi sazón, 
                  yo misma arreglo la salsa rosada, la salsa de ajo, yo misma me inventé los platos.
                </p>
                <p>
                  En octubre de 2024 cumplimos 3 años con el negocio. No ha sido un camino fácil, pero tratamos 
                  de que sea lo más sanito posible, y que el placer que tengan sea un gusto de sabor impresionante.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="/images/interior/interior.png"
                alt="Interior de Sabor Urbano"
                className="rounded-2xl shadow-2xl w-full"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Nuestros Valores</h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              Los principios que nos guían cada día para ofrecer la mejor experiencia gastronómica a nuestros clientes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valores.map((valor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <i className={`${valor.icon} text-2xl text-primary`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-secondary mb-3">{valor.title}</h3>
                  <p className="text-neutral-600">{valor.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
              Más que Comida, una Experiencia
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              En Sabor Urbano no solo te alimentamos, te entretenemos. Creemos que la buena comida 
              se disfruta mejor en un ambiente divertido y acogedor.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {eventos.map((evento, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card 
                  className="overflow-hidden cursor-pointer group"
                  onClick={() => setSelectedEvento(evento)}
                  hover={true}
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                          <i className={`${evento.icon} text-xl text-primary`}></i>
                        </div>
                        <h3 className="text-xl font-bold text-secondary">{evento.title}</h3>
                      </div>
                      <p className="text-neutral-600 line-clamp-3">{evento.description}</p>
                      <div className="mt-4 flex items-center text-primary font-semibold text-sm">
                        <span>Ver más detalles</span>
                        <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform duration-300"></i>
                      </div>
                    </div>
                    <div className="md:w-1/3 relative overflow-hidden">
                      <img
                        src={evento.image}
                        alt={evento.title}
                        className="w-full h-48 md:h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding urban-gradient text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestro Reconocimiento</h2>
            <p className="text-xl text-cream max-w-3xl mx-auto">
              Cada pedido es parte de nuestra historia. Gracias por elegir Sabor Urbano 
              y hacer que seamos reconocidos en toda Medellín.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-lg font-semibold mb-1">{stat.text}</div>
                {stat.subtitle && (
                  <div className="text-sm text-neutral-400">{stat.subtitle}</div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12 p-8 bg-white/5 rounded-2xl backdrop-blur-sm"
          >
            <p className="text-lg leading-relaxed">
              <strong>Nos visitan desde diferentes partes del valle de aburra</strong> solo para conocer 
              nuestro negocio. En Google Maps tenemos muchas visitas del sitio, y seguimos creciendo 
              con el boca a boca de nuestros clientes satisfechos.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Modal para eventos */}
      <Modal 
        isOpen={!!selectedEvento} 
        onClose={() => setSelectedEvento(null)}
        className="w-full"
      >
        {selectedEvento && (
          <div className="flex flex-col lg:flex-row">
            {/* Imagen */}
            <div className="lg:w-1/2 relative">
              <img
                src={selectedEvento.image}
                alt={selectedEvento.title}
                className="w-full h-64 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:hidden"></div>
            </div>
            
            {/* Contenido */}
            <div className="lg:w-1/2 p-8">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <i className={`${selectedEvento.icon} text-2xl text-primary`}></i>
                </div>
                <h2 className="text-3xl font-bold text-secondary">{selectedEvento.title}</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-neutral-700 leading-relaxed text-lg mb-6">
                  {selectedEvento.description}
                </p>
                
                {/* Información adicional específica por evento */}
                {selectedEvento.title === 'Noches de Película' && (
                  <div className="bg-cream p-6 rounded-xl">
                    <h4 className="font-bold text-secondary mb-3">¿Cómo funciona?</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Solo dinos qué película quieres ver</li>
                      <li>• Organizamos la mesa perfecta para ti</li>
                      <li>• Ambiente acogedor y familiar</li>
                      <li>• Disponible los fines de semana</li>
                    </ul>
                  </div>
                )}
                
                {selectedEvento.title === 'Partidos en Pantalla Grande' && (
                  <div className="bg-cream p-6 rounded-xl">
                    <h4 className="font-bold text-secondary mb-3">Experiencia deportiva</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Pantalla grande de alta definición</li>
                      <li>• Ambiente perfecto para ver fútbol</li>
                      <li>• Comida deliciosa durante el partido</li>
                      <li>• Comparte la emoción con otros fanáticos</li>
                    </ul>
                  </div>
                )}
                
                {selectedEvento.title === 'Juegos de Mesa' && (
                  <div className="bg-cream p-6 rounded-xl">
                    <h4 className="font-bold text-secondary mb-3">Diversión garantizada</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Variedad de juegos disponibles</li>
                      <li>• Perfecto para familias y amigos</li>
                      <li>• Entretenimiento mientras esperas</li>
                      <li>• Ambiente relajado y divertido</li>
                    </ul>
                  </div>
                )}
                
                {selectedEvento.title === 'Encuentros de Moteros' && (
                  <div className="bg-cream p-6 rounded-xl">
                    <h4 className="font-bold text-secondary mb-3">Punto de encuentro motero</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Hasta 20 motos por caravana</li>
                      <li>• Reconocidos en la comunidad motera</li>
                      <li>• Parada perfecta en tus rutas</li>
                      <li>• Ambiente motero auténtico</li>
                    </ul>
                  </div>
                )}
              </div>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setSelectedEvento(null)}
                  className="btn-secondary flex-1"
                >
                  Cerrar
                </button>
                <a
                  href="https://wa.me/573245022369?text=¡Hola! Me interesa saber más sobre los eventos en Sabor Urbano"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 text-center"
                >
                  <i className="fab fa-whatsapp mr-2"></i>
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </main>
  )
}

export default About