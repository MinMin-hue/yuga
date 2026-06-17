import { Routes, Route } from 'react-router-dom'
import PageShell from './components/layout/PageShell'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import CourseDetail from './pages/CourseDetail'
import Lesson from './pages/Lesson'
import Dashboard from './pages/Dashboard'
import Community from './pages/Community'
import Achievements from './pages/Achievements'
import Auth from './pages/Auth'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <PageShell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route path="/lesson/:courseId/:chapterId/:moduleType" element={<Lesson />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/community" element={<Community />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageShell>
  )
}
