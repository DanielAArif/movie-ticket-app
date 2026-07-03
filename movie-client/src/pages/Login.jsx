import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { authLogin, authRegister } from '../services/authService';

export default function Login() {
    const [isRegister, setIsRegister] = useState(false);
    const navigate = useNavigate();
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const onSubmit = async (data) => {
        const loadingToast = toast.loading('Mengotentikasi...');
        try {
            if (isRegister) {
                await authRegister(data);
                toast.success('Registrasi berhasil, silakan login!', { id: loadingToast });
                setIsRegister(false);
                reset();
            } else {
                const res = await authLogin(data);
                localStorage.setItem('token', res.token);
                localStorage.setItem('username', res.username);
                toast.success('Selamat datang kembali!', { id: loadingToast });
                navigate('/');
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Terjadi kesalahan.', { id: loadingToast });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white border border-gray-200 p-8 rounded-xl shadow-sm w-full max-w-sm">
                <h2 className="text-xl font-bold text-gray-950 text-center mb-6">{isRegister ? 'Buat Akun' : 'Selamat Datang'}</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {isRegister && (
                        <div>
                            <label className="block text-xs font-medium text-gray-600 mb-1">Username</label>
                            <input type="text" className="w-full border border-gray-200 rounded-lg p-2 text-sm focus:outline-none focus:border-gray-400" 
                                {...register("username", { required: "Username wajib diisi" })} />
                            {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
                        </div>
                    )}
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
                        <input type="email" className="w-full border border-gray-200 rounded-lg p-2 text-sm focus:outline-none focus:border-gray-400" 
                            {...register("email", { 
                                required: "Email wajib diisi",
                                pattern: { value: /^\S+@\S+$/i, message: "Format email tidak valid" }
                            })} />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Password</label>
                        <input type="password" className="w-full border border-gray-200 rounded-lg p-2 text-sm focus:outline-none focus:border-gray-400" 
                            {...register("password", { 
                                required: "Password wajib diisi",
                                minLength: { value: 6, message: "Password minimal 6 karakter" }
                            })} />
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                    </div>
                    <button type="submit" className="w-full bg-gray-950 text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-800 cursor-pointer">{isRegister ? 'Daftar' : 'Masuk'}</button>
                </form>
                <button onClick={() => { setIsRegister(!isRegister); reset(); }} className="w-full text-center text-xs text-gray-500 mt-4 hover:underline cursor-pointer">
                    {isRegister ? 'Sudah punya akun? Login' : 'Belum punya akun? Register'}
                </button>
            </div>
        </div>
    );
}