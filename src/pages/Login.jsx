import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/login', { email, password });
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('role', response.data.role);

            if (response.data.role === 'admin') navigate('/dashboard');
            else navigate('/profile');
            // eslint-disable-next-line no-unused-vars
        } catch (error) {
            alert('Login Gagal!, Periksa Email dan Password');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <form onSubmit={handleLogin} className="p-8 bg-white shadow-lg rounded-lg w-96">
                <h2 className="text-2xl font-bold mb-6 text-center">Login DataCenter</h2>
                <input type="email" placeholder="Email" className="w-full p-2 mb-4 border-rounded"
                    onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" className="w-full p-2 mb-4 border-rounded"
                    onChange={(e) => setPassword(e.target.value)} />
                <button type="submit" className="w-full bg-blue-400 
                text-white py-2 rounded hover:bg-blue-700">Login</button>
            </form>
        </div>
    )
}