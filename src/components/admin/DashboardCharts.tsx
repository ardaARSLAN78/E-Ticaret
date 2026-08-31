'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const salesData = [
  { day: 'Pzt', ciro: 12400, siparis: 14, ziyaretci: 420 },
  { day: 'Sal', ciro: 18900, siparis: 22, ziyaretci: 580 },
  { day: 'Çar', ciro: 15600, siparis: 18, ziyaretci: 490 },
  { day: 'Per', ciro: 24200, siparis: 29, ziyaretci: 710 },
  { day: 'Cum', ciro: 31800, siparis: 38, ziyaretci: 950 },
  { day: 'Cts', ciro: 42500, siparis: 51, ziyaretci: 1280 },
  { day: 'Paz', ciro: 38900, siparis: 46, ziyaretci: 1140 },
];

export default function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Revenue Curve (8 Cols) */}
      <div className="lg:col-span-8 bg-[#121E2E] p-6 rounded-3xl border border-[#1E3048] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">Haftalık Satış Grafiği (TL)</h3>
            <p className="text-xs text-slate-400">Son 7 günün onaylanmış ciro trendi</p>
          </div>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Haftalık Toplam: 184.300 TL
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCiro" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3048" vertical={false} />
              <XAxis dataKey="day" stroke="#64748B" textAnchor="middle" tick={{ fontSize: 11 }} />
              <YAxis stroke="#64748B" tick={{ fontSize: 11 }} tickFormatter={(val) => `${val / 1000}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0B131E',
                  borderColor: '#1E3048',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="ciro"
                name="Ciro (TL)"
                stroke="#10B981"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorCiro)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Orders Bar Chart (4 Cols) */}
      <div className="lg:col-span-4 bg-[#121E2E] p-6 rounded-3xl border border-[#1E3048] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">Günlük Sipariş Dağılımı</h3>
            <p className="text-xs text-slate-400">Adet bazlı günlük siparişler</p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3048" vertical={false} />
              <XAxis dataKey="day" stroke="#64748B" tick={{ fontSize: 11 }} />
              <YAxis stroke="#64748B" tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0B131E',
                  borderColor: '#1E3048',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="siparis" name="Sipariş Adedi" fill="#38BDF8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
