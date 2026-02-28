import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

import { Layout } from './components/Layout/Layout';
import { ProtectedRoute } from './components/Layout/ProtectedRoute';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Explore } from './pages/Explore';
import { Mentors } from './pages/Mentors';
import { PostIdea } from './pages/PostIdea';
import { Dashboard } from './pages/Dashboard';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="explore" element={<Explore />} />
              <Route path="mentors" element={<Mentors />} />
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<Signup />} />

              <Route path="post-idea" element={
                <ProtectedRoute>
                  <PostIdea />
                </ProtectedRoute>
              } />

              <Route path="dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
