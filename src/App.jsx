import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Courses from './pages/Courses/Courses';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Contact from './pages/Contact/Contact';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/contact" element={<Contact />} />

              {/* Placeholder routes */}
              <Route path="/coaches" element={<ComingSoon title="Our Coaches" />} />
              <Route path="/about" element={<ComingSoon title="About Us" />} />
              <Route path="/blog" element={<ComingSoon title="Blog" />} />
              <Route path="/testimonials" element={<ComingSoon title="Testimonials" />} />
              <Route path="/dashboard" element={<ComingSoon title="Dashboard" />} />
              <Route path="/courses/:id" element={<ComingSoon title="Course Details" />} />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#333',
                color: '#fff',
              },
              success: {
                iconTheme: {
                  primary: '#22c55e',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

// Coming Soon Component
const ComingSoon = ({ title }) => (
  <div style={{
    paddingTop: '120px',
    paddingBottom: '80px',
    minHeight: '60vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center'
  }}>
    <h1 style={{ marginBottom: '16px' }}>{title}</h1>
    <p style={{ color: 'var(--gray-600)', fontSize: '1.125rem' }}>
      This page is coming soon. Stay tuned!
    </p>
  </div>
);

// 404 Not Found Component
const NotFound = () => (
  <div style={{
    paddingTop: '120px',
    paddingBottom: '80px',
    minHeight: '60vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center'
  }}>
    <h1 style={{ fontSize: '6rem', marginBottom: '16px', color: 'var(--primary-600)' }}>404</h1>
    <h2 style={{ marginBottom: '16px' }}>Page Not Found</h2>
    <p style={{ color: 'var(--gray-600)', marginBottom: '24px' }}>
      The page you're looking for doesn't exist or has been moved.
    </p>
    <a href="/" className="btn btn-primary">Go Back Home</a>
  </div>
);

export default App;
