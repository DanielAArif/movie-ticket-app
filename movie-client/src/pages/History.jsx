import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Trash2, AlertTriangle, Film, History as HistoryIcon } from 'lucide-react';
import { getOrderHistory, cancelOrder } from '../services/orderService';

export default function History() {
    const [orders, setOrders] = useState([]);

    const fetchHistory = async () => {
        try {
            const data = await getOrderHistory();
            setOrders(data);
        } catch {
            toast.error('Gagal memuat riwayat.', { position: 'top-center' });
        }
    };

    useEffect(() => { fetchHistory(); }, []);

    const handleCancel = (idOrder) => {
        toast((t) => (
            <div className="w-full max-w-md p-2 flex flex-col gap-4">
                <div className="flex items-start gap-3">
                    <div className="bg-amber-50 p-2 rounded-full text-amber-600 shrink-0">
                        <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                        <h4 className="text-base font-bold text-gray-950">Batalkan Pesanan Tiket?</h4>
                        <p className="text-sm text-gray-500 mt-0.5">Tindakan ini akan menghapus pesanan dari daftar aktif Anda secara permanen.</p>
                    </div>
                </div>
                
                <div className="flex gap-2.5 justify-end border-t border-gray-100 pt-3">
                    <button 
                        className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-sm font-semibold rounded-lg text-gray-700 cursor-pointer transition" 
                        onClick={() => toast.dismiss(t.id)}
                    >
                        Tidak
                    </button>
                    <button 
                        className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-sm font-semibold rounded-lg text-white cursor-pointer transition shadow-sm" 
                        onClick={async () => {
                            toast.dismiss(t.id);
                            const loadingToast = toast.loading('Membatalkan pesanan...', { position: 'top-center' });
                            try {
                                await cancelOrder(idOrder);
                                toast.success('Pesanan berhasil dibatalkan.', { id: loadingToast, position: 'top-center' });
                                fetchHistory();
                            } catch {
                                toast.error('Gagal membatalkan pesanan.', { id: loadingToast, position: 'top-center' });
                            }
                        }}
                    >
                        Ya, Batalkan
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

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-200 p-6 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="max-w-4xl mx-auto bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl p-8 mt-4 relative z-10">
                
                {/* HEADER */}
                <div className="flex justify-between items-center mb-8 border-b border-neutral-800 pb-5">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl text-neutral-950 shadow-md shadow-amber-500/10">
                            <HistoryIcon className="w-5 h-5 stroke-[2.5]" />
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-white tracking-tight uppercase">Riwayat Pemesanan</h2>
                            <p className="text-xs text-neutral-400 mt-0.5">Kelola daftar tiket nonton aktif Anda</p>
                        </div>
                    </div>
                    <Link to="/" className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 px-3 py-2 bg-neutral-850 border border-neutral-800 rounded-xl transition hover:border-amber-500/30">
                        <ArrowLeft className="w-3.5 h-3.5" /> Kembali
                    </Link>
                </div>

                {/* TABEL DAFTAR ORDER */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                        <thead>
                            <tr className="border-b border-neutral-800 text-neutral-400 font-semibold text-xs tracking-wider uppercase">
                                <th className="pb-4 font-bold">Film</th>
                                <th className="pb-4 font-bold text-center">Jumlah</th>
                                <th className="pb-4 font-bold">Total Bayar</th>
                                <th className="pb-4 font-bold">Jadwal Nonton</th>
                                <th className="pb-4 font-bold">Tanggal Pesan</th>
                                <th className="pb-4 text-right font-bold">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800/60">
                            {orders.map(order => (
                                <tr key={order.id_order} className="text-neutral-200 hover:bg-neutral-850/40 transition-colors group">
                                    {/* Judul Film */}
                                    <td className="py-4.5 font-bold text-white pr-4">
                                        <div className="flex items-center gap-2">
                                            <Film className="w-3.5 h-3.5 text-amber-500 shrink-0 opacity-70 group-hover:opacity-100 transition-opacity" />
                                            <span className="tracking-tight">{order.movie_name}</span>
                                        </div>
                                    </td>
                                    {/* Jumlah Tiket */}
                                    <td className="py-4.5 text-center font-semibold">
                                        <span className="inline-block px-2 py-0.5 bg-neutral-800 border border-neutral-700 text-neutral-300 text-xs rounded-md">
                                            {order.quantity} Pcs
                                        </span>
                                    </td>
                                    {/* Total Bayar */}
                                    <td className="py-4.5 font-black text-amber-400 tracking-tight">
                                        Rp {order.total_price.toLocaleString('id-ID')}
                                    </td>
                                    {/* Jadwal Nonton */}
                                    <td className="py-4.5 text-xs text-neutral-300 font-medium">
                                        {new Date(order.watch_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })} WIB
                                    </td>
                                    {/* Tanggal Pesan */}
                                    <td className="py-4.5 text-xs text-neutral-400">
                                        {new Date(order.created_at).toLocaleDateString('id-ID')}
                                    </td>
                                    {/* Tombol Aksi */}
                                    <td className="py-4.5 text-right">
                                        <button 
                                            onClick={() => handleCancel(order.id_order)} 
                                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold text-red-400 hover:text-white hover:bg-red-950/40 border border-transparent hover:border-red-900/50 transition cursor-pointer"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" /> Cancel
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="text-center py-12 text-neutral-500 font-medium">
                                        Belum ada riwayat transaksi aktif.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}