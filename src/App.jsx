import { Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/common/Header/Header'
import Footer from './components/common/Footer/Footer'
import WhatsAppFloat from './components/common/WhatsAppFloat/WhatsAppFloat'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Menu from './pages/Menu/Menu'
import useScrollToTop from './hooks/useScrollToTop'

function App() {
  // Hook para scroll automático al cambiar de página
  useScrollToTop()

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <AnimatePresence mode="wait">
        <Routes>
          <Route 
            path="/" 
            element={
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Home />
              </motion.div>
            } 
          />
          <Route 
            path="/menu" 
            element={
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Menu />
              </motion.div>
            } 
          />
          <Route 
            path="/nosotros" 
            element={
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <About />
              </motion.div>
            } 
          />
          <Route 
            path="/contacto" 
            element={
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Contact />
              </motion.div>
            } 
          />
        </Routes>
      </AnimatePresence>
      
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App