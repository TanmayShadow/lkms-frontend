import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { Login } from '@/pages/Login/Login';
import { Register } from '@/pages/Register/Register';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Add other routes */}
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}