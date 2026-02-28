import { Routes, Route } from 'react-router-dom'
import { ResumeProvider } from '@/context/ResumeContext'
import { ThemeProvider } from '@/context/ThemeContext'
import Layout from '@/layouts/Layout'
import Home from '@/pages/Home'
import Builder from '@/pages/Builder'
import Preview from '@/pages/Preview'
import Proof from '@/pages/Proof'

export default function App() {
  return (
    <ResumeProvider>
      <ThemeProvider>
        <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/builder" element={<Builder />} />
        <Route path="/preview" element={<Preview />} />
        <Route path="/proof" element={<Proof />} />
      </Route>
    </Routes>
      </ThemeProvider>
    </ResumeProvider>
  )
}
