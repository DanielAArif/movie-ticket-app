import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Clapperboard, LogOut, History as HistoryIcon, User, Ticket, X, Plus, Minus, AlertCircle } from 'lucide-react';
import { getAuthToken, getUsername, logout } from '../utils/auth';
import { getMovies } from '../services/movieService';
import { createOrder } from '../services/orderService';

export default function Home() {
    const [movies, setMovies] = useState([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState('');
    
    // State Baru untuk Modal dan Quantity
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
        setQuantity(1); // Reset jumlah tiket setiap kali membuka modal baru
    };

    const handlePesan = async () => {
        if (!selectedMovie) return;
        
        const token = getAuthToken();
        const loadingToast = toast.loading('Memproses pemesanan...', { position: 'top-center' });
        
        try {
            await createOrder(selectedMovie.id_movie, quantity);
            toast.success(`Berhasil memesan ${quantity} tiket! (Inc. Pajak 10%)`, { id: loadingToast, position: 'top-center' });
            setSelectedMovie(null); // Tutup modal setelah sukses
        } catch (err) {
            toast.error(err.response?.data?.message || 'Terjadi kesalahan sistem.', { id: loadingToast, position: 'top-center' });
        }
    };

    // Fungsi Konfirmasi Logout dengan Ukuran Lebih Besar dan Proporsional
    const handleLogoutConfirm = () => {
        toast((t) => (
            <div className="w-full max-w-md p-2 flex flex-col gap-4">
                <div className="flex items-start gap-3">
                    <div className="bg-red-50 p-2 rounded-full text-red-600 shrink-0">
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
            // Menimpa style bawaan react-hot-toast agar box kontainer melebar dengan manis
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

    // Kalkulasi harga dinamis di dalam modal
    const basePrice = 35000;
    const priceWithTaxPerTicket = basePrice + (0.1 * basePrice); // 38500
    const totalBayar = priceWithTaxPerTicket * quantity;

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800">
            {/* NAVBAR */}
            <nav className="bg-white border-b border-gray-200 p-4 max-w-6xl mx-auto flex justify-between items-center">
                <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-gray-950">
                    <Clapperboard className="w-6 h-6 text-gray-950" />
                    <span>MOVIE TIX</span>
                </div>
                <div className="flex gap-6 items-center">
                    {isLoggedIn ? (
                        <>
                            <div className="flex items-center gap-1.5 text-sm text-gray-600 font-medium">
                                <User className="w-4 h-4" />
                                <span>{user}</span>
                            </div>
                            <Link to="/history" className="flex items-center gap-1 text-sm font-medium hover:underline text-gray-700">
                                <HistoryIcon className="w-4 h-4" /> History
                            </Link>
                            <button onClick={handleLogoutConfirm} className="flex items-center gap-1 text-sm font-medium text-red-600 hover:underline cursor-pointer">
                                <LogOut className="w-4 h-4" /> Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="px-4 py-2 bg-gray-950 text-white text-sm font-medium rounded-lg hover:bg-gray-800">Login</Link>
                    )}
                </div>
            </nav>

            {/* MAIN CONTENT */}
            <main className="max-w-6xl mx-auto px-4 py-12">
                <h2 className="text-2xl font-bold text-gray-950 mb-6">Sedang Tayang</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {movies.map(movie => (
                        <div key={movie.id_movie} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-gray-950">{movie.movie_name}</h3>
                                <p className="text-sm text-gray-500 mt-1">Jadwal: {new Date(movie.watch_at).toLocaleString('id-ID')}</p>
                            </div>
                            <div className="mt-6">
                                <p className="text-lg font-bold text-gray-950 mb-3">Rp {priceWithTaxPerTicket.toLocaleString('id-ID')} <span className="text-xs font-normal text-gray-400">(Inc. Pajak 10%)</span></p>
                                {isLoggedIn ? (
                                    <button onClick={() => handleOpenModal(movie)} className="w-full py-2 bg-gray-950 text-white font-medium rounded-lg hover:bg-gray-800 text-sm flex items-center justify-center gap-2 cursor-pointer">
                                        Detail & Pesan
                                    </button>
                                ) : (
                                    <button disabled className="w-full py-2 bg-gray-200 text-gray-400 font-medium rounded-lg text-sm cursor-not-allowed">Login untuk Memesan</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* MODAL DETAIL & PEMESANAN MULTI-TIKET */}
            {selectedMovie && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 relative shadow-xl border border-gray-100">
                        {/* Tombol Close */}
                        <button onClick={() => setSelectedMovie(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer">
                            <X className="w-5 h-5" />
                        </button>

                        {/* Detail Movie */}
                        <div className="mb-6">
                            <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-2.5 py-1 rounded-full mb-2">Sinema Aktif</span>
                            <h3 className="text-xl font-bold text-gray-950">{selectedMovie.movie_name}</h3>
                            <p className="text-sm text-gray-500 mt-2">
                                <strong>Jadwal Tayang:</strong> {new Date(selectedMovie.watch_at).toLocaleString('id-ID')} WIB
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                                <strong>Harga Satuan:</strong> Rp {priceWithTaxPerTicket.toLocaleString('id-ID')} <span className="text-xs">(Termasuk Pajak)</span>
                            </p>
                        </div>

                        <hr className="border-gray-100 my-4" />

                        {/* Pengatur Jumlah Tiket (Quantity) */}
                        <div className="flex items-center justify-between my-6">
                            <span className="text-sm font-semibold text-gray-900">Jumlah Tiket</span>
                            <div className="flex items-center gap-3 border border-gray-200 rounded-lg p-1.5 bg-gray-50">
                                <button 
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    className="p-1 hover:bg-white rounded text-gray-600 disabled:opacity-50 cursor-pointer"
                                    disabled={quantity <= 1}
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-8 text-center text-sm font-bold text-gray-950">{quantity}</span>
                                <button 
                                    onClick={() => setQuantity(q => q + 1)}
                                    className="p-1 hover:bg-white rounded text-gray-600 cursor-pointer"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Total Ringkasan Bayar */}
                        <div className="bg-gray-950 text-white p-4 rounded-xl mb-6 flex justify-between items-center">
                            <div>
                                <p className="text-xs text-gray-400 font-medium">Total Pembayaran</p>
                                <p className="text-xl font-bold tracking-tight">Rp {totalBayar.toLocaleString('id-ID')}</p>
                            </div>
                            <div className="text-right text-xs text-gray-400">
                                {quantity} x Tiket
                            </div>
                        </div>

                        {/* Tombol Aksi Akhir */}
                        <button onClick={handlePesan} className="w-full py-3 bg-gray-950 text-white font-semibold rounded-xl hover:bg-gray-800 transition flex items-center justify-center gap-2 cursor-pointer shadow-sm">
                            <Ticket className="w-4 h-4" /> Konfirmasi & Beli Tiket
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}