import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Clapperboard, Mail, Lock, User, KeyRound, ArrowRightLeft } from 'lucide-react';
import { authLogin, authRegister } from '../services/authService';

export default function Login() {
    const [isRegister, setIsRegister] = useState(false);
    const navigate = useNavigate();
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const onSubmit = async (data) => {
        const loadingToast = toast.loading('Mengotentikasi...', { position: 'top-center' });
        try {
            if (isRegister) {
                await authRegister(data);
                toast.success('Registrasi berhasil, silakan login!', { id: loadingToast, position: 'top-center' });
                setIsRegister(false);
                reset();
            } else {
                const res = await authLogin(data);
                localStorage.setItem('token', res.token);
                localStorage.setItem('username', res.username);
                toast.success('Selamat datang kembali!', { id: loadingToast, position: 'top-center' });
                navigate('/');
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Terjadi kesalahan.', { id: loadingToast, position: 'top-center' });
        }
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-200 flex items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-amber-500/5 blur-[150px] rounded-full pointer-events-none"></div>

            <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-2xl shadow-2xl w-full max-w-md relative z-10 transition-all duration-300">
                <div className="flex flex-col items-center mb-8">
                    <div className="p-3 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl text-neutral-950 shadow-lg shadow-amber-500/10 mb-3 animate-pulse">
                        <Clapperboard className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <h1 className="text-sm font-black tracking-widest text-amber-500 uppercase">Movie Tix Pass</h1>
                    <h2 className="text-xl font-black text-white tracking-tight mt-1">
                        {isRegister ? 'Buat Akun Bioskop' : 'Selamat Datang Kembali'}
                    </h2>
                    <p className="text-xs text-neutral-400 mt-1 text-center">
                        {isRegister ? 'Daftar untuk mulai memesan tiket film favorit' : 'Masuk untuk mengakses tiket dan riwayat nonton'}
                    </p>
                </div>

                {/* FORM UTAMA */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* FIELD USERNAME (HANYA SAAT REGISTER) */}
                    {isRegister && (
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">Username</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500">
                                    <User className="w-4 h-4" />
                                </span>
                                <input 
                                    type="text" 
                                    placeholder="Masukkan username Anda"
                                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition" 
                                    {...register("username", { required: "Username wajib diisi" })} 
                                />
                            </div>
                            {errors.username && <p className="text-red-400 text-xs mt-1.5 font-medium flex items-center gap-1">⚠️ {errors.username.message}</p>}
                        </div>
                    )}

                    {/* FIELD EMAIL */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">Email</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500">
                                <Mail className="w-4 h-4" />
                            </span>
                            <input 
                                type="email" 
                                placeholder="nama@email.com"
                                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition" 
                                {...register("email", { 
                                    required: "Email wajib diisi",
                                    pattern: { value: /^\S+@\S+$/i, message: "Format email tidak valid" }
                                })} 
                            />
                        </div>
                        {errors.email && <p className="text-red-400 text-xs mt-1.5 font-medium flex items-center gap-1">⚠️ {errors.email.message}</p>}
                    </div>

                    {/* FIELD PASSWORD */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">Password</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500">
                                <Lock className="w-4 h-4" />
                            </span>
                            <input 
                                type="password" 
                                placeholder="••••••••"
                                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition" 
                                {...register("password", { 
                                    required: "Password wajib diisi",
                                    minLength: { value: 6, message: "Password minimal 6 karakter" }
                                })} 
                            />
                        </div>
                        {errors.password && <p className="text-red-400 text-xs mt-1.5 font-medium flex items-center gap-1">⚠️ {errors.password.message}</p>}
                    </div>

                    {/* TOMBOL SUBMIT */}
                    <button 
                        type="submit" 
                        className="w-full bg-linear-to-r from-amber-500 to-amber-600 hover:brightness-110 text-neutral-950 py-3 rounded-xl text-sm font-black uppercase tracking-wider transition duration-200 shadow-lg shadow-amber-500/10 cursor-pointer mt-2 flex items-center justify-center gap-2"
                    >
                        <KeyRound className="w-4 h-4 stroke-[2.5]" />
                        {isRegister ? 'Daftar Akun' : 'Masuk Masuk'}
                    </button>
                </form>

                {/* SWITCH TOGGLE LOGIN/REGISTER */}
                <div className="border-t border-neutral-800/80 mt-6 pt-5">
                    <button 
                        onClick={() => { setIsRegister(!isRegister); reset(); }} 
                        className="w-full text-center text-xs font-bold text-neutral-400 hover:text-amber-400 flex items-center justify-center gap-2 py-2 rounded-xl bg-neutral-950/40 border border-neutral-800/40 hover:border-amber-500/20 transition cursor-pointer"
                    >
                        <ArrowRightLeft className="w-3.5 h-3.5 text-amber-500" />
                        {isRegister ? 'Sudah punya akun resmi? Login di sini' : 'Belum punya akun? Registrasi Member'}
                    </button>
                </div>

            </div>
        </div>
    );
}