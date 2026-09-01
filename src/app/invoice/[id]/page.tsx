"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Download, Printer, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

interface OrderData {
  id: string;
  order_number: string;
  customer_name: string;
  wa_number: string;
  total_amount: number;
  created_at: string;
  items: {
    name: string;
    quantity: number;
    price: number;
  }[];
}

export default function InvoicePage() {
  const params = useParams();
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchInvoice() {
      if (!params.id) return;
      
      setLoading(true);
      
      // 1. Fallback for old mock orders in sessionStorage
      const savedData = sessionStorage.getItem(`order_${params.id}`);
      if (savedData) {
        try {
          const parsed = JSON.parse(savedData);
          setOrderData({
            id: params.id as string,
            order_number: params.id as string,
            customer_name: parsed.customer.name,
            wa_number: parsed.customer.wa,
            total_amount: parsed.total,
            created_at: parsed.date,
            items: parsed.items.map((i: any) => ({
              name: i.name,
              quantity: i.quantity,
              price: i.price
            }))
          });
          setLoading(false);
          return;
        } catch (e) {
          console.error("Error parsing session data", e);
        }
      }

      // 2. Fetch from Supabase
      const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(params.id as string);
      
      let query = supabase.from('orders').select('*');
      if (isUUID) {
        query = query.eq('id', params.id as string);
      } else {
        query = query.eq('order_number', params.id as string);
      }
      
      const { data: order, error: orderError } = await query.single();
      
      if (orderError || !order) {
        setError("Resi tidak ditemukan.");
        setLoading(false);
        return;
      }

      // Fetch items for this order
      const { data: itemsData, error: itemsError } = await supabase
        .from('order_items')
        .select('*, product:products(name)')
        .eq('order_id', order.id);

      let mappedItems = [];
      if (itemsData && !itemsError) {
        mappedItems = itemsData.map((item: any) => ({
          name: item.product?.name || "Produk Kulit",
          quantity: item.quantity,
          price: item.subtotal / item.quantity
        }));
      }

      setOrderData({
        id: order.id,
        order_number: order.order_number,
        customer_name: order.customer_name,
        wa_number: order.wa_number,
        total_amount: order.total_amount,
        created_at: order.created_at,
        items: mappedItems
      });
      
      setLoading(false);
    }

    fetchInvoice();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 animate-pulse font-medium">Memuat resi (receipt)...</p>
      </div>
    );
  }

  if (error || !orderData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
        <p className="text-red-500 font-medium">{error}</p>
        <Link href="/" className="px-4 py-2 bg-accent text-white rounded-lg font-medium hover:bg-accent-dark transition-colors">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 font-sans flex flex-col items-center selection:bg-accent/30">
      
      {/* Actions (Hidden on Print) */}
      <div className="w-full max-w-3xl flex justify-between items-center mb-6 print-hidden">
        <button onClick={() => window.history.back()} className="text-gray-500 hover:text-foreground transition-colors font-medium">
          &larr; Kembali
        </button>
        <div className="flex gap-4">
          <button 
            onClick={handlePrint}
            className="bg-white border border-gray-200 text-foreground px-4 py-2.5 rounded-xl flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-sm font-semibold text-sm"
          >
            <Download size={18} />
            Unduh PDF
          </button>
          <button 
            onClick={handlePrint}
            className="bg-accent text-white px-4 py-2.5 rounded-xl flex items-center gap-2 hover:bg-accent-dark transition-colors shadow-sm shadow-accent/20 font-semibold text-sm"
          >
            <Printer size={18} />
            Cetak Resi
          </button>
        </div>
      </div>

      {/* Invoice Document */}
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl overflow-hidden print-document border border-gray-100">
        {/* Header */}
        <div className="bg-foreground text-background p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
          <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-accent/20 blur-3xl rounded-full mix-blend-screen pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 className="text-accent w-8 h-8" />
              <h1 className="font-serif text-3xl font-bold tracking-tight">KayLancar.</h1>
            </div>
            <p className="text-background/70 text-sm">Distributor Kulit Dimsum & Pangsit Premium</p>
          </div>
          <div className="text-left md:text-right relative z-10">
            <h2 className="text-2xl font-bold tracking-widest uppercase mb-1">INVOICE</h2>
            <p className="text-accent font-semibold">{orderData.order_number}</p>
          </div>
        </div>

        <div className="p-8 md:p-12">
          {/* Info Section */}
          <div className="flex flex-col md:flex-row justify-between gap-8 mb-12">
            <div>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Ditagihkan Kepada</h3>
              <p className="font-bold text-gray-900 text-lg">{orderData.customer_name}</p>
              <p className="text-gray-600 mt-1 font-medium">{orderData.wa_number}</p>
            </div>
            <div className="text-left md:text-right">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Tanggal Pesanan</h3>
              <p className="font-bold text-gray-900">
                {new Intl.DateTimeFormat('id-ID', {
                  day: 'numeric', month: 'long', year: 'numeric',
                  hour: '2-digit', minute: '2-digit'
                }).format(new Date(orderData.created_at))}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-12 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="py-4 font-bold text-gray-400 uppercase tracking-wider text-xs">Deskripsi Produk</th>
                  <th className="py-4 font-bold text-gray-400 uppercase tracking-wider text-xs text-center">Jml</th>
                  <th className="py-4 font-bold text-gray-400 uppercase tracking-wider text-xs text-right">Harga</th>
                  <th className="py-4 font-bold text-gray-400 uppercase tracking-wider text-xs text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orderData.items.map((item, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-4 font-semibold text-gray-900">{item.name}</td>
                    <td className="py-4 text-gray-600 font-medium text-center">{item.quantity}</td>
                    <td className="py-4 text-gray-600 font-medium text-right">
                      {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(item.price)}
                    </td>
                    <td className="py-4 font-bold text-gray-900 text-right">
                      {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(item.price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end mb-12">
            <div className="w-full max-w-sm space-y-4">
              <div className="flex justify-between text-gray-600 font-medium">
                <span>Subtotal</span>
                <span>{new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(orderData.total_amount)}</span>
              </div>
              <div className="flex justify-between text-gray-600 font-medium border-b border-gray-100 pb-4">
                <span>Ongkos Kirim</span>
                <span>Menunggu Konfirmasi</span>
              </div>
              <div className="flex justify-between font-serif font-bold text-3xl text-gray-900 pt-2">
                <span>Total</span>
                <span className="text-accent">{new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(orderData.total_amount)}</span>
              </div>
            </div>
          </div>

          {/* Footer/Instructions */}
          <div className="border-t border-gray-200 pt-8 text-sm text-gray-600">
            <p className="font-bold text-gray-900 mb-2">Instruksi Pembayaran:</p>
            <p>Silakan tunggu Admin kami menghubungi Anda via WhatsApp untuk mengonfirmasi biaya ongkos kirim. Detail pembayaran (Transfer Bank) akan diinformasikan langsung oleh Admin.</p>
          </div>
        </div>
      </div>
      
    </div>
  );
}
