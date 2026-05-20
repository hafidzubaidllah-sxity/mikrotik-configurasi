import { motion } from 'framer-motion'
import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import Overview from './components/Overview'
import Topology from './components/Topology'
import Devices from './components/Devices'
import Configuration from './components/Configuration'
import Testing from './components/Testing'
import Troubleshooting from './components/Troubleshooting'
import Result from './components/Result'
import Gallery from './components/Gallery'
import Footer from './components/Footer'

export default function App() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#18181b' }}>
      <Sidebar />
      <motion.main
        id="main-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{ marginLeft: 240, flex: 1, minWidth: 0 }}
      >
        <Hero />
        <Overview />
        <Topology />
        <Devices />
        <Configuration />
        <Testing />
        <Troubleshooting />
        <Result />
        <Gallery />
        <Footer />
      </motion.main>
      <style>{`
        @media (max-width: 900px) {
          #main-content { margin-left: 0 !important; }
          .desktop-sidebar { display: none !important; }
          .mobile-btn { display: flex !important; }
        }
      `}</style>
    </div>
  )
}
