'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { 
  ClipboardList, 
  Search, 
  Eye, 
  Printer, 
  Truck, 
  CheckCircle2, 
  X, 
  Clock, 
  AlertCircle,
  FileText,
  DollarSign,
  TrendingUp,
  Package,
  Calendar,
  Send,
  User,
  MapPin,
  Phone,
  Mail,
  RefreshCw
} from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';

interface OrdersManagerClientProps {
  initialOrders: any[];
  siteSetting: any;
}

export default function OrdersManagerClient({ initialOrders, siteSetting }: OrdersManagerClientProps) {
  const { addToast } = useStore();
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [trackingInput, setTrackingInput] = useState('');

  // Stats calculation
  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const pendingOrders = orders.filter((o) => o.orderStatus === 'PENDING').length;
  const shippedOrders = orders.filter((o) => o.orderStatus === 'SHIPPED').length;
  const deliveredOrders = orders.filter((o) => o.orderStatus === 'DELIVERED').length;

  const filteredOrders = orders.filter((o) => {
    const matchSearch =
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerEmail.toLowerCase().includes(search.toLowerCase());

    const matchStatus = statusFilter === 'ALL' || o.orderStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'UPDATE_STATUS',
          orderId,
          orderStatus: newStatus,
        }),
      });

      if (res.ok) {
        setOrders(
          orders.map((o) => (o.id === orderId ? { ...o, orderStatus: newStatus } : o))
        );
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder({ ...selectedOrder, orderStatus: newStatus });
        }
        addToast(`Sipariş durumu "${newStatus}" olarak güncellendi!`, 'success');
      }
    } catch {
      addToast('Durum güncellenemedi.', 'error');
    }
  };

  const handleSaveTracking = async (orderId: string) => {
    if (!trackingInput.trim()) return;
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'SAVE_TRACKING',
          orderId,
          trackingNumber: trackingInput.trim(),
          orderStatus: 'SHIPPED',
        }),
      });

      if (res.ok) {
        setOrders(
          orders.map((o) =>
            o.id === orderId
              ? { ...o, trackingNumber: trackingInput.trim(), orderStatus: 'SHIPPED' }
              : o
          )
        );
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder({
            ...selectedOrder,
            trackingNumber: trackingInput.trim(),
            orderStatus: 'SHIPPED',
          });
        }
        setTrackingInput('');
        addToast('Kargo takip kodu tanımlandı ve sipariş "Kargoya Verildi" yapıldı!', 'success');
      }
    } catch {
      addToast('Kargo kodu kaydedilemedi.', 'error');
    }
  };

  const statusMap: Record<string, { label: string; bg: string; text: string; border: string }> = {
    PENDING: { label: 'Bekliyor', bg: 'bg-amber-500/15', text: 'text-amber-400', border: 'border-amber-500/30' },
    PREPARING: { label: 'Hazırlanıyor', bg: 'bg-sky-500/15', text: 'text-sky-400', border: 'border-sky-500/30' },
    SHIPPED: { label: 'Kargolandı', bg: 'bg-indigo-500/15', text: 'text-indigo-400', border: 'border-indigo-500/30' },
    DELIVERED: { label: 'Teslim Edildi', bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/30' },
    CANCELLED: { label: 'İptal', bg: 'bg-rose-500/15', text: 'text-rose-400', border: 'border-rose-500/30' },
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#121E2E] to-[#18283D] p-6 rounded-3xl border border-[#1E3048] shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-950/50 shrink-0">
            <ClipboardList className="w-6 h-6 text-emerald-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                SİPARİŞ MERKEZİ
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {orders.length} Toplam Sipariş
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Sipariş & Fatura Yönetimi
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => addToast('Sipariş listesi yenilendi!', 'info')}
            className="p-2.5 rounded-2xl bg-[#0B131E] hover:bg-[#18283D] text-slate-300 border border-[#1E3048] transition"
            title="Yenile"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Toplam Ciro</span>
            <strong className="text-2xl font-black text-emerald-400 font-mono">{formatPrice(totalRevenue)}</strong>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Bekleyen Sipariş</span>
            <strong className="text-2xl font-black text-amber-400">{pendingOrders}</strong>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Kargoda Olanlar</span>
            <strong className="text-2xl font-black text-indigo-400">{shippedOrders}</strong>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold">
            <Truck className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#121E2E] border border-[#1E3048] shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Teslim Edilen</span>
            <strong className="text-2xl font-black text-white">{deliveredOrders}</strong>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-[#121E2E] p-4 rounded-3xl border border-[#1E3048] flex flex-col lg:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="relative w-full lg:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Sipariş no, müşteri adı veya e-posta ara..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#0B131E] border border-[#1E3048] focus:border-emerald-500 rounded-2xl text-xs text-white outline-none shadow-inner transition"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto no-scrollbar">
          {[
            { id: 'ALL', label: 'Tümü' },
            { id: 'PENDING', label: 'Bekleyen' },
            { id: 'PREPARING', label: 'Hazırlanan' },
            { id: 'SHIPPED', label: 'Kargolanan' },
            { id: 'DELIVERED', label: 'Teslim Edilen' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                statusFilter === tab.id
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-950/40'
                  : 'bg-[#0B131E] text-slate-400 hover:text-white hover:bg-[#18283D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-[#121E2E] rounded-3xl border border-[#1E3048] p-6 space-y-4 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-slate-400 uppercase text-[10px] tracking-wider border-b border-[#1E3048]">
              <tr>
                <th className="pb-3.5">Sipariş No</th>
                <th className="pb-3.5">Müşteri</th>
                <th className="pb-3.5">Tarih</th>
                <th className="pb-3.5">Kargo Firması</th>
                <th className="pb-3.5">Tutar</th>
                <th className="pb-3.5">Ödeme</th>
                <th className="pb-3.5">Durum</th>
                <th className="pb-3.5 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E3048] text-slate-300">
              {filteredOrders.map((o) => {
                const st = statusMap[o.orderStatus] || { label: o.orderStatus, bg: 'bg-slate-800', text: 'text-slate-300', border: 'border-slate-700' };
                return (
                  <tr key={o.id} className="hover:bg-[#18283D]/60 transition group">
                    <td className="py-4 font-mono font-bold text-white group-hover:text-emerald-400 transition">
                      {o.orderNumber}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0">
                          {o.customerName.charAt(0)}
                        </div>
                        <div>
                          <span className="font-bold text-white block">{o.customerName}</span>
                          <span className="text-[10px] text-slate-400">{o.city}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-slate-400">{formatDate(o.createdAt)}</td>
                    <td className="py-4">
                      <span className="font-bold text-slate-200">{o.cargoCompany}</span>
                      {o.trackingNumber ? (
                        <span className="text-[10px] text-emerald-400 font-mono block">
                          Takip: {o.trackingNumber}
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-500 block">Kodu Bekliyor</span>
                      )}
                    </td>
                    <td className="py-4 font-black text-white font-mono text-sm">{formatPrice(o.totalAmount)}</td>
                    <td className="py-4">
                      <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-[#0B131E] border border-[#1E3048] text-slate-300 font-mono">
                        {o.paymentMethod}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${st.bg} ${st.text} ${st.border}`}>
                        {st.label}
                      </span>
                    </td>
                    <td className="py-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="px-3 py-1.5 rounded-xl bg-[#0B131E] hover:bg-emerald-600 hover:text-white border border-[#1E3048] text-slate-300 font-bold text-xs transition inline-flex items-center gap-1.5 shadow"
                      >
                        <Eye className="w-3.5 h-3.5 text-emerald-400 group-hover:text-white" />
                        <span>Detay</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ULTRA MODERN ORDER DETAIL MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-[#121E2E] border border-[#1E3048] rounded-3xl p-6 sm:p-8 max-w-3xl w-full space-y-6 my-8 shadow-2xl relative">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#1E3048] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                  <ClipboardList className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                    SİPARİŞ DETAYI & FATURA
                  </span>
                  <h3 className="text-lg font-black font-mono text-white">
                    {selectedOrder.orderNumber}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 rounded-xl bg-[#0B131E] text-slate-400 hover:text-white border border-[#1E3048]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Status Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#0B131E] border border-[#1E3048]">
                <span className="text-slate-500 block mb-1 text-[10px] font-bold uppercase">Sipariş Durumu</span>
                <select
                  value={selectedOrder.orderStatus}
                  onChange={(e) => handleUpdateStatus(selectedOrder.id, e.target.value)}
                  className="bg-[#121E2E] text-emerald-400 font-bold border border-[#1E3048] rounded-xl px-2 py-1.5 text-xs outline-none w-full cursor-pointer"
                >
                  <option value="PENDING">Bekliyor</option>
                  <option value="PREPARING">Hazırlanıyor</option>
                  <option value="SHIPPED">Kargolandı</option>
                  <option value="DELIVERED">Teslim Edildi</option>
                  <option value="CANCELLED">İptal</option>
                </select>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#0B131E] border border-[#1E3048]">
                <span className="text-slate-500 block mb-1 text-[10px] font-bold uppercase">Ödeme Türü</span>
                <strong className="text-white font-mono text-xs block">{selectedOrder.paymentMethod}</strong>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#0B131E] border border-[#1E3048]">
                <span className="text-slate-500 block mb-1 text-[10px] font-bold uppercase">Toplam Tutar</span>
                <strong className="text-emerald-400 font-black text-sm font-mono block">
                  {formatPrice(selectedOrder.totalAmount)}
                </strong>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#0B131E] border border-[#1E3048]">
                <span className="text-slate-500 block mb-1 text-[10px] font-bold uppercase">Sipariş Tarihi</span>
                <span className="text-slate-300 text-xs block">{formatDate(selectedOrder.createdAt)}</span>
              </div>
            </div>

            {/* Cargo Tracking Barcode Input */}
            <div className="p-5 rounded-2xl bg-[#0B131E] border border-emerald-500/30 space-y-3">
              <label className="text-xs font-bold text-white flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-400" />
                <span>Kargo Takip Barkodu Tanımla ({selectedOrder.cargoCompany})</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  defaultValue={selectedOrder.trackingNumber || ''}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="Örn: YK9283746192 veya ARAS-98124"
                  className="flex-1 px-3.5 py-2.5 bg-[#121E2E] border border-[#1E3048] rounded-xl text-xs text-white font-mono outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => handleSaveTracking(selectedOrder.id)}
                  className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-xs rounded-xl shadow-lg transition"
                >
                  Kaydet & Kargola
                </button>
              </div>
            </div>

            {/* Customer & Address Details Card */}
            <div className="p-5 rounded-2xl bg-[#0B131E] border border-[#1E3048] text-xs space-y-2">
              <h4 className="font-bold text-white uppercase text-[11px] tracking-wider flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-400" />
                <span>Müşteri & Teslimat Bilgileri</span>
              </h4>
              <p className="text-white font-bold text-sm">{selectedOrder.customerName}</p>
              <p className="text-slate-300">{selectedOrder.fullAddress}</p>
              <p className="text-slate-400 font-semibold">{selectedOrder.district} / {selectedOrder.city}</p>
              <p className="text-slate-400">📞 {selectedOrder.customerPhone} &bull; ✉️ {selectedOrder.customerEmail}</p>
            </div>

            {/* Products in Order */}
            <div className="space-y-2">
              <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">
                Sipariş Edilen Ürünler
              </h4>
              <div className="divide-y divide-[#1E3048] border border-[#1E3048] rounded-2xl overflow-hidden bg-[#0B131E]">
                {JSON.parse(selectedOrder.itemsJson || '[]').map((item: any, idx: number) => (
                  <div key={idx} className="p-3.5 flex items-center gap-3 text-xs">
                    <img
                      src={item.image}
                      alt=""
                      className="w-12 h-14 rounded-xl object-cover bg-slate-800 border border-[#1E3048]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-white truncate text-sm">{item.title}</p>
                      {item.variant && <p className="text-xs text-emerald-400 font-semibold">{item.variant}</p>}
                      <p className="text-[11px] text-slate-400">{item.quantity} Adet x {formatPrice(item.price)}</p>
                    </div>
                    <span className="font-black text-white font-mono text-sm">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-[#1E3048]">
              <button
                onClick={() => setIsInvoiceModalOpen(true)}
                className="px-5 py-2.5 bg-[#0B131E] hover:bg-[#18283D] text-slate-200 border border-[#1E3048] rounded-xl text-xs font-bold flex items-center gap-2 transition"
              >
                <Printer className="w-4 h-4 text-emerald-400" />
                <span>E-Arşiv Fatura & Sevk İrsaliyesi</span>
              </button>

              <button
                onClick={() => setSelectedOrder(null)}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow transition"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRINTABLE INVOICE MODAL */}
      {isInvoiceModalOpen && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="bg-white text-stone-900 rounded-3xl p-8 max-w-3xl w-full space-y-6 my-8 shadow-2xl">
            <div className="flex justify-between items-center border-b border-stone-200 pb-4">
              <span className="text-xs font-bold uppercase text-stone-500">
                E-Arşiv Fatura & Sevk İrsaliyesi Önizleme
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-[#1e4b3e] hover:bg-[#2a6955] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Yazdır / PDF Olarak Kaydet</span>
                </button>
                <button
                  onClick={() => setIsInvoiceModalOpen(false)}
                  className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Area */}
            <div id="printable-invoice" className="p-8 border border-stone-300 rounded-2xl space-y-6 bg-white">
              <div className="flex justify-between items-start border-b border-stone-200 pb-6">
                <div>
                  <h2 className="text-2xl font-black text-stone-900">{siteSetting.siteName}</h2>
                  <p className="text-xs text-stone-500">{siteSetting.address}</p>
                  <p className="text-xs text-stone-500">VKN: {siteSetting.taxNumber} - {siteSetting.taxOffice}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                    E-ARŞİV FATURA
                  </span>
                  <p className="text-xs font-mono font-bold mt-2">{selectedOrder.orderNumber}</p>
                  <p className="text-xs text-stone-500">{formatDate(selectedOrder.createdAt)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 text-xs">
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">MÜŞTERİ BİLGİLERİ</h4>
                  <p className="font-bold">{selectedOrder.customerName}</p>
                  <p>{selectedOrder.fullAddress}</p>
                  <p>{selectedOrder.district} / {selectedOrder.city}</p>
                  <p>Tel: {selectedOrder.customerPhone}</p>
                </div>
                <div className="text-right">
                  <h4 className="font-bold text-stone-900 mb-1">ÖDEME & KARGO</h4>
                  <p>Ödeme Yöntemi: <strong>{selectedOrder.paymentMethod}</strong></p>
                  <p>Kargo Firması: <strong>{selectedOrder.cargoCompany}</strong></p>
                  {selectedOrder.trackingNumber && <p>Takip No: <strong>{selectedOrder.trackingNumber}</strong></p>}
                </div>
              </div>

              <table className="w-full text-xs border border-stone-200">
                <thead className="bg-stone-100 font-bold">
                  <tr>
                    <th className="p-2.5 text-left">Ürün Açıklaması</th>
                    <th className="p-2.5 text-center">Miktar</th>
                    <th className="p-2.5 text-right">Birim Fiyat</th>
                    <th className="p-2.5 text-right">Toplam</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {JSON.parse(selectedOrder.itemsJson || '[]').map((it: any, i: number) => (
                    <tr key={i}>
                      <td className="p-2.5">
                        <strong>{it.title}</strong>
                        {it.variant && <span className="text-stone-500 block text-[11px]">{it.variant}</span>}
                      </td>
                      <td className="p-2.5 text-center font-bold">{it.quantity}</td>
                      <td className="p-2.5 text-right font-mono">{formatPrice(it.price)}</td>
                      <td className="p-2.5 text-right font-bold font-mono">{formatPrice(it.price * it.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex justify-end text-xs space-y-1">
                <div className="w-64 space-y-1.5">
                  <div className="flex justify-between">
                    <span>Ara Toplam:</span>
                    <span className="font-mono">{formatPrice(selectedOrder.subTotal)}</span>
                  </div>
                  {selectedOrder.discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-800 font-bold">
                      <span>İndirim:</span>
                      <span className="font-mono">-{formatPrice(selectedOrder.discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Kargo Ücreti:</span>
                    <span className="font-mono">{selectedOrder.shippingCost === 0 ? '0,00 TL' : formatPrice(selectedOrder.shippingCost)}</span>
                  </div>
                  <div className="flex justify-between text-base font-black border-t border-stone-300 pt-2 text-[#1e4b3e]">
                    <span>GENEL TOPLAM:</span>
                    <span className="font-mono">{formatPrice(selectedOrder.totalAmount)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
