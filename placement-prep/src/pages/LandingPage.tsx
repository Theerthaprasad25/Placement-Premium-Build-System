import { Link } from 'react-router-dom'
import { Code2, Video, BarChart3, FileText, Bell } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Ace Your Placement
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-xl">
          Practice, assess, and prepare for your dream job
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/dashboard"
            className="inline-flex items-center px-8 py-3 rounded-lg font-medium text-white bg-primary hover:bg-primary-hover transition-colors"
          >
            Get Started
          </Link>
          <Link
            to="/resume/builder"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-medium border-2 border-primary text-primary hover:bg-primary/5 transition-colors"
          >
            <FileText className="w-5 h-5" />
            Resume Builder
          </Link>
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-medium border-2 border-primary text-primary hover:bg-primary/5 transition-colors"
          >
            <Bell className="w-5 h-5" />
            Job Notifications
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Code2 className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Practice Problems</h3>
            <p className="text-gray-600">Solve coding challenges across DSA, system design, and more.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Video className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Mock Interviews</h3>
            <p className="text-gray-600">Simulate real interview conditions with timed mock sessions.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Track Progress</h3>
            <p className="text-gray-600">Monitor your growth with detailed analytics and insights.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 md:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">ATS Resume Builder</h3>
                  <p className="text-gray-600">Create ATS-friendly resumes with live preview, templates, and scoring.</p>
                </div>
              </div>
              <Link
                to="/resume/builder"
                className="inline-flex items-center gap-2 px-6 py-2 rounded-lg font-medium border-2 border-primary text-primary hover:bg-primary/5 transition-colors"
              >
                Build Resume
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 text-sm border-t border-gray-200">
        © {new Date().getFullYear()} Placement Prep. All rights reserved.
      </footer>
    </div>
  )
}
