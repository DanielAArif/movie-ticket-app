import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Trash2, AlertTriangle } from 'lucide-react';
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
        <div className="min-h-screen bg-gray-50 text-gray-800 p-6">
            <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-950">Riwayat Pemesanan</h2>
                    <Link to="/" className="text-sm text-gray-600 hover:underline flex items-center gap-1">
                        <ArrowLeft className="w-4 h-4" /> Kembali
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-gray-200 text-gray-400 font-medium">
                                <th className="pb-3">Film</th>
                                <th className="pb-3">Jumlah Tiket</th>
                                <th className="pb-3">Total Bayar</th>
                                <th className="pb-3">Jadwal Nonton</th>
                                <th className="pb-3">Tanggal Pesan</th>
                                <th className="pb-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.map(order => (
                                <tr key={order.id_order} className="text-gray-950">
                                    <td className="py-4 font-medium">{order.movie_name}</td>
                                    <td className="py-4 font-medium">{order.quantity} Pcs</td>
                                    <td className="py-4">Rp {order.total_price.toLocaleString('id-ID')}</td>
                                    <td className="py-4 text-gray-500">{new Date(order.watch_at).toLocaleString('id-ID')}</td>
                                    <td className="py-4 text-gray-500">{new Date(order.created_at).toLocaleDateString('id-ID')}</td>
                                    <td className="py-4 text-right">
                                        <button onClick={() => handleCancel(order.id_order)} className="text-xs font-semibold text-red-600 hover:underline flex items-center gap-1 justify-end ml-auto cursor-pointer">
                                            <Trash2 className="w-3.5 h-3.5" /> Cancel
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="text-center py-8 text-gray-400">Belum ada riwayat transaksi aktif.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}