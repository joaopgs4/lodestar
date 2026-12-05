import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Demo from './pages/Demo'
import Developers from './pages/Developers'
import Home from './pages/Home'
import HowItWorks from './pages/HowItWorks'
import NotFound from './pages/NotFound'
import Publishers from './pages/Publishers'
import Trust from './pages/Trust'
import WhoPays from './pages/WhoPays'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="who-pays" element={<WhoPays />} />
        <Route path="publishers" element={<Publishers />} />
        <Route path="trust" element={<Trust />} />
        <Route path="developers" element={<Developers />} />
        <Route path="about" element={<About />} />
        <Route path="demo" element={<Demo />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
