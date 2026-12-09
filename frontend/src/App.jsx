import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { AuthProvider } from './context/AuthContext';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import BookParcelPage from './pages/BookParcelPage';
import MyParcelsPage from './pages/MyParcelsPage';

// Lazy-loaded AgentPanel - produces separate chunk
const AgentPanel = lazy(() => import('./pages/AgentPanel'));

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/book" element={
            <ProtectedRoute>
              <BookParcelPage />
            </ProtectedRoute>
          } />
          <Route path="/my-parcels" element={
            <ProtectedRoute>
              <MyParcelsPage />
            </ProtectedRoute>
          } />
          <Route path="/agent" element={
            <ProtectedRoute requiredRole="agent">
              <Suspense fallback={<div className="loading">Loading agent tools...</div>}>
                <AgentPanel />
              </Suspense>
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
