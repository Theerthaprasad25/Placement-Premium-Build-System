import { Routes, Route, Navigate } from 'react-router-dom'
import { ResumeProvider } from './context/ResumeContext'
import { ThemeProvider } from './context/ThemeContext'
import { JobsProvider } from './context/JobsContext'
import LandingPage from './pages/LandingPage'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Practice from './pages/Practice'
import Assessments from './pages/Assessments'
import Resources from './pages/Resources'
import Results from './pages/Results'
import History from './pages/History'
import Profile from './pages/Profile'
import RBShell from './pages/rb/RBShell'
import RBStep from './pages/rb/RBStep'
import RBProof from './pages/rb/RBProof'
import ResumeLayout from './layouts/ResumeLayout'
import ResumeHome from './pages/resume/ResumeHome'
import ResumeBuilder from './pages/resume/ResumeBuilder'
import ResumePreview from './pages/resume/ResumePreview'
import ResumeProof from './pages/resume/ResumeProof'
import JobsLayout from './layouts/JobsLayout'
import JobsDashboard from './pages/jobs/JobsDashboard'
import JobsSaved from './pages/jobs/JobsSaved'
import JobsDigest from './pages/jobs/JobsDigest'
import JobsSettings from './pages/jobs/JobsSettings'

function App() {
  return (
    <ResumeProvider>
      <ThemeProvider>
        <JobsProvider>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="practice" element={<Practice />} />
        <Route path="assessments" element={<Assessments />} />
        <Route path="resources" element={<Resources />} />
        <Route path="results" element={<Results />} />
        <Route path="history" element={<History />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="/rb" element={<RBShell />}>
        <Route index element={<Navigate to="/rb/01-problem" replace />} />
        <Route path="01-problem" element={<RBStep />} />
        <Route path="02-market" element={<RBStep />} />
        <Route path="03-architecture" element={<RBStep />} />
        <Route path="04-hld" element={<RBStep />} />
        <Route path="05-lld" element={<RBStep />} />
        <Route path="06-build" element={<RBStep />} />
        <Route path="07-test" element={<RBStep />} />
        <Route path="08-ship" element={<RBStep />} />
        <Route path="proof" element={<RBProof />} />
      </Route>
      <Route path="/resume" element={<ResumeLayout />}>
        <Route index element={<ResumeHome />} />
        <Route path="builder" element={<ResumeBuilder />} />
        <Route path="preview" element={<ResumePreview />} />
        <Route path="proof" element={<ResumeProof />} />
      </Route>
      <Route path="/jobs" element={<JobsLayout />}>
        <Route index element={<JobsDashboard />} />
        <Route path="saved" element={<JobsSaved />} />
        <Route path="digest" element={<JobsDigest />} />
        <Route path="settings" element={<JobsSettings />} />
      </Route>
    </Routes>
        </JobsProvider>
      </ThemeProvider>
    </ResumeProvider>
  )
}

export default App
