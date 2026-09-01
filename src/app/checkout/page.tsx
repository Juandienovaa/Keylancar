"use client";

import { useState, useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Receipt } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    wa: "",
    address: "",
    notes: ""
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background text-foreground">
        <h1 className="text-4xl font-serif mb-4">Keranjang Anda Kosong</h1>
        <Link href="/#products" className="text-accent hover:text-accent-dark flex items-center gap-2 font-sans font-medium transition-colors">
          <ArrowLeft size={16} /> Kembali ke Toko
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customer_name: formData.name,
          wa_number: formData.wa,
          total_amount: getTotalPrice(),
          items: items
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Checkout failed');
      }

      const orderId = data.orderId;

      let waMessage = `Halo Admin KayLancar, saya ingin memesan:%0A%0A`;
      items.forEach(item => {
        waMessage += `${item.quantity}x ${item.name} - Rp ${item.price.toLocaleString('id-ID')}%0A`;
      });
      waMessage += `%0ATotal: Rp ${getTotalPrice().toLocaleString('id-ID')}%0A`;
      waMessage += `%0ANama: ${formData.name}%0A`;
      waMessage += `Alamat: ${formData.address}%0A`;
      if (formData.notes) waMessage += `Catatan: ${formData.notes}%0A`;
      
      const invoiceLink = `${window.location.origin}/invoice/${orderId}`;
      waMessage += `%0ALink Struk: ${invoiceLink}`;

      const adminWA = "628123456789"; 

      // Open WA in new tab first to avoid popup blockers potentially caused by navigation
      window.open(`https://wa.me/${adminWA}?text=${waMessage}`, '_blank');
      
      // Clear Cart and Redirect
      clearCart();
      router.push(`/invoice/${orderId}`);
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("Terjadi kesalahan saat memproses pesanan. Silakan coba lagi.");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
        
        {/* Left Column: Form */}
        <div className="flex-1">
          <Link href="/#products" className="text-foreground/60 hover:text-accent inline-flex items-center gap-2 mb-8 transition-colors">
            <ArrowLeft size={16} /> Kembali ke Produk
          </Link>
          
          <h1 className="text-4xl font-serif font-bold mb-8">Detail Checkout</h1>
          
          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Nama Lengkap</label>
                <input 
                  required 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full p-4 bg-white border border-foreground/10 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                  placeholder="Nama Anda"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Nomor WhatsApp</label>
                <input 
                  required 
                  type="tel" 
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={formData.wa}
                  onChange={e => {
                    // Hanya izinkan angka
                    const onlyNums = e.target.value.replace(/[^0-9]/g, '');
                    setFormData({...formData, wa: onlyNums});
                  }}
                  className="w-full p-4 bg-white border border-foreground/10 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                  placeholder="08123456789"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Alamat Pengiriman</label>
                <textarea 
                  required 
                  rows={3}
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  className="w-full p-4 bg-white border border-foreground/10 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Nama Jalan, Gedung, Kota"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Catatan Pesanan (Opsional)</label>
                <textarea 
                  rows={2}
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                  className="w-full p-4 bg-white border border-foreground/10 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Permintaan khusus..."
                />
              </div>
            </div>
          </form>
        </div>

        {/* Right Column: Order Summary */}
        <div className="w-full lg:w-[450px]">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-foreground/5 sticky top-8">
            <h2 className="text-2xl font-serif font-bold mb-6">Ringkasan Pesanan</h2>
            
            <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-sm">{item.name}</h4>
                    <p className="text-foreground/60 text-sm">Jml: {item.quantity}</p>
                  </div>
                  <div className="font-medium text-sm">
                    {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-foreground/10 pt-6 space-y-4">
              <div className="flex justify-between text-foreground/60">
                <span>Subtotal</span>
                <span>{new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(getTotalPrice())}</span>
              </div>
              <div className="flex justify-between text-foreground/60">
                <span>Pengiriman</span>
                <span>Dihitung via WA</span>
              </div>
              <div className="flex justify-between font-serif font-bold text-2xl pt-2">
                <span>Total</span>
                <span>{new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(getTotalPrice())}</span>
              </div>
            </div>
            
            <button 
              type="submit"
              form="checkout-form"
              className="flex items-center justify-center gap-3 w-full max-w-[90%] md:max-w-md mx-auto py-3.5 px-6 rounded-full bg-[#F17623] text-white font-semibold text-sm md:text-base transition-transform hover:scale-[1.02] active:scale-95 mt-8 shadow-lg"
            >
              <Receipt className="w-5 h-5 shrink-0" />
              <span className="md:hidden">Selesaikan Pesanan</span>
              <span className="hidden md:inline">Selesaikan Pesanan & Hubungi Admin</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
