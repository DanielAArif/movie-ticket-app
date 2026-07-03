import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Clapperboard, LogOut, History as HistoryIcon, User, Ticket, X, Plus, Minus, AlertCircle, Calendar, Film } from 'lucide-react';
import { getAuthToken, getUsername, logout } from '../utils/auth';
import { getMovies } from '../services/movieService';
import { createOrder } from '../services/orderService';

export default function Home() {
    const [movies, setMovies] = useState([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState('');
    
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        setIsLoggedIn(!!getAuthToken());
        setUser(getUsername() || '');
        
        getMovies()
            .then(data => setMovies(data))
            .catch(() => toast.error('Gagal memuat daftar film.', { position: 'top-center' }));
    }, []);

    const handleOpenModal = (movie) => {
        setSelectedMovie(movie);
        setQuantity(1);
    };

    const handlePesan = async () => {
        if (!selectedMovie) return;
        
        const loadingToast = toast.loading('Memproses pemesanan...', { position: 'top-center' });
        
        try {
            await createOrder(selectedMovie.id_movie, quantity);
            toast.success(`Berhasil memesan ${quantity} tiket! (Inc. Pajak 10%)`, { id: loadingToast, position: 'top-center' });
            setSelectedMovie(null);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Terjadi kesalahan sistem.', { id: loadingToast, position: 'top-center' });
        }
    };

    const handleLogoutConfirm = () => {
        toast((t) => (
            <div className="w-full max-w-md p-2 flex flex-col gap-4">
                <div className="flex items-start gap-3">
                    <div className="bg-red-950/50 p-2 rounded-full text-red-400 border border-red-900/50 shrink-0">
                        <AlertCircle className="w-5 h-5" />
                    </div>
                    <div>
                        <h4 className="text-base font-bold text-gray-950">Konfirmasi Keluar</h4>
                        <p className="text-sm text-gray-500 mt-0.5">Apakah Anda yakin ingin logout dari akun <strong>{user}</strong>?</p>
                    </div>
                </div>
                
                <div className="flex gap-2.5 justify-end border-t border-gray-100 pt-3">
                    <button 
                        className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-sm font-semibold rounded-lg text-gray-700 cursor-pointer transition" 
                        onClick={() => toast.dismiss(t.id)}
                    >
                        Batal
                    </button>
                    <button 
                        className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-sm font-semibold rounded-lg text-white cursor-pointer transition shadow-sm" 
                        onClick={() => {
                            toast.dismiss(t.id);
                            logout();
                        }}
                    >
                        Ya, Keluar
                    </button>
                </div>
            </div>
        ), { 
            duration: 6000,
            position: 'top-center',
            style: {
                maxWidth: '420px',
                width: '100%',
                padding: '12px',
                borderRadius: '16px',
                boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
                border: '1px solid rgb(243 244 246)'
            }
        });
    };

    const basePrice = 35000;
    const priceWithTaxPerTicket = basePrice + (0.1 * basePrice);
    const totalBayar = priceWithTaxPerTicket * quantity;

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-200 relative overflow-hidden">
            <div className="absolute top-0 left-1/4 w-[600px] h-[250px] bg-amber-500/5 blur-[150px] rounded-full pointer-events-none"></div>
            <div className="absolute top-1/3 right-1/4 w-[500px] h-[250px] bg-amber-600/5 blur-[150px] rounded-full pointer-events-none"></div>

            {/* NAVBAR */}
            <nav className="bg-neutral-900 border-b border-neutral-800 sticky top-0 z-40 backdrop-blur-md bg-opacity-95">
                <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-2.5 font-black text-xl tracking-wider text-white">
                        <div className="p-1.5 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg text-neutral-950 shadow-md">
                            <Clapperboard className="w-5 h-5 stroke-[2.5]" />
                        </div>
                        <span className="bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">MOVIE TIX</span>
                    </div>
                    <div className="flex gap-6 items-center">
                        {isLoggedIn ? (
                            <>
                                <div className="flex items-center gap-1.5 text-xs bg-neutral-800 border border-neutral-700 px-3 py-1.5 rounded-xl text-neutral-300 font-bold">
                                    <User className="w-3.5 h-3.5 text-amber-500" />
                                    <span>{user}</span>
                                </div>
                                <Link to="/history" className="flex items-center gap-1.5 text-sm font-bold text-neutral-400 hover:text-amber-400 transition">
                                    <HistoryIcon className="w-4 h-4" /> History
                                </Link>
                                <button onClick={handleLogoutConfirm} className="flex items-center gap-1.5 text-sm font-bold text-red-400 hover:text-red-300 cursor-pointer transition">
                                    <LogOut className="w-4 h-4" /> Logout
                                </button>
                            </>
                        ) : (
                            <Link to="/login" className="px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 text-sm font-bold rounded-xl hover:brightness-110 shadow-lg shadow-amber-500/10 transition">Login</Link>
                        )}
                    </div>
                </div>
            </nav>

            {/* MAIN CONTENT */}
            <main className="max-w-6xl mx-auto px-6 py-12 relative z-10">
                <div className="flex items-center gap-2.5 mb-8 border-b border-neutral-800/60 pb-4">
                    <Film className="w-5 h-5 text-amber-500" />
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">Sedang Tayang di Bioskop</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {movies.map(movie => (
                        <div key={movie.id_movie} className="bg-neutral-900 border border-neutral-800/80 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:border-neutral-700 transition duration-300 relative overflow-hidden group">
                            {/* Dekorasi Aksen Garis Atas Kartu */}
                            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
                            
                            <div>
                                <h3 className="text-lg font-black text-white tracking-tight group-hover:text-amber-400 transition-colors duration-300 leading-snug">{movie.movie_name}</h3>
                                <div className="flex items-center gap-2 text-xs text-neutral-400 mt-3 bg-neutral-950 p-2.5 rounded-xl border border-neutral-800/40">
                                    <Calendar className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                    <span>{new Date(movie.watch_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })} WIB</span>
                                </div>
                            </div>
                            
                            <div className="mt-8 pt-4 border-t border-neutral-800/60">
                                <div className="flex flex-col mb-4">
                                    <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Harga Tiket</span>
                                    <p className="text-xl font-black text-amber-400 tracking-tight mt-0.5">
                                        Rp {priceWithTaxPerTicket.toLocaleString('id-ID')}
                                        <span className="text-[10px] font-medium text-neutral-400 block sm:inline ml-0 sm:ml-1.5">(Inc. Pajak 10%)</span>
                                    </p>
                                </div>
                                
                                {isLoggedIn ? (
                                    <button onClick={() => handleOpenModal(movie)} className="w-full py-2.5 bg-neutral-800 hover:bg-amber-500 text-neutral-200 hover:text-neutral-950 font-bold border border-neutral-700 hover:border-amber-400 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer transition duration-300 shadow-md">
                                        Detail & Pesan Tiket
                                    </button>
                                ) : (
                                    <button disabled className="w-full py-2.5 bg-neutral-800/40 text-neutral-600 border border-neutral-800/60 font-bold rounded-xl text-sm cursor-not-allowed">Login untuk Memesan</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* MODAL DETAIL & PEMESANAN TIKET */}
            {selectedMovie && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="bg-neutral-900 rounded-2xl max-w-md w-full p-6 relative shadow-2xl border border-neutral-800">
                        {/* Tombol Close */}
                        <button onClick={() => setSelectedMovie(null)} className="absolute top-4 right-4 text-neutral-400 hover:text-white p-1 hover:bg-neutral-800 rounded-lg transition cursor-pointer">
                            <X className="w-5 h-5" />
                        </button>

                        {/* Detail Movie */}
                        <div className="mb-6">
                            <span className="inline-block bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-md mb-3">Sinema Aktif</span>
                            <h3 className="text-xl font-black text-white tracking-tight leading-tight">{selectedMovie.movie_name}</h3>
                            
                            <div className="mt-4 space-y-2 bg-neutral-950 p-4 rounded-xl border border-neutral-800/60 text-sm">
                                <p className="text-neutral-400 flex justify-between">
                                    <span>Jadwal Tayang:</span> 
                                    <strong className="text-neutral-200 font-semibold">{new Date(selectedMovie.watch_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })} WIB</strong>
                                </p>
                                <p className="text-neutral-400 flex justify-between">
                                    <span>Harga Satuan:</span> 
                                    <strong className="text-amber-400 font-bold">Rp {priceWithTaxPerTicket.toLocaleString('id-ID')}</strong>
                                </p>
                            </div>
                        </div>

                        <hr className="border-neutral-800 my-4" />

                        {/* Pengatur Jumlah Tiket (Quantity) */}
                        <div className="flex items-center justify-between my-5">
                            <span className="text-sm font-bold text-white uppercase tracking-wider">Jumlah Tiket</span>
                            <div className="flex items-center gap-3 border border-neutral-700 rounded-xl p-1.5 bg-neutral-950">
                                <button 
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    className="p-1.5 hover:bg-neutral-800 text-neutral-400 hover:text-white rounded-lg disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer transition"
                                    disabled={quantity <= 1}
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-8 text-center text-sm font-black text-white">{quantity}</span>
                                <button 
                                    onClick={() => setQuantity(q => q + 1)}
                                    className="p-1.5 hover:bg-neutral-800 text-neutral-400 hover:text-white rounded-lg cursor-pointer transition"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Total Ringkasan Bayar */}
                        <div className="bg-gradient-to-br from-neutral-950 to-neutral-900 border border-neutral-800 text-white p-4 rounded-xl mb-6 flex justify-between items-center shadow-inner">
                            <div>
                                <p className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Total Pembayaran</p>
                                <p className="text-2xl font-black text-amber-400 tracking-tight mt-0.5">Rp {totalBayar.toLocaleString('id-ID')}</p>
                            </div>
                            <div className="px-3 py-1 bg-neutral-800 border border-neutral-700 rounded-lg text-xs font-bold text-neutral-300">
                                {quantity} x Tiket
                            </div>
                        </div>

                        {/* Tombol Pesan */}
                        <button onClick={handlePesan} className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:brightness-110 text-neutral-950 font-black rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10 uppercase tracking-wider text-sm">
                            <Ticket className="w-4 h-4 stroke-[2.5]" /> Konfirmasi & Beli Tiket
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}