import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MainLayout from './components/MainLayout';

function ProtectedRoute({children})
{
  const token = localStorage.getItem('token');
  return token ? children : <Navugate to="/login"/>;
}

//profile
const Profile = () => (
  <div className="p-8">
    <h1 className="text-2xl font-bold">Profil Saya</h1>
    <p>Nama: {localStorage.getItem('role')}</p>
  </div>
);

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<login/>} />
        <Route path="/dashboard" element={<ProtectedRoute> <Dashboard/> </ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute> <Profile/> </ProtectedRoute>} />
        <Route path="/" element={<Navigate to="/login"/>} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;