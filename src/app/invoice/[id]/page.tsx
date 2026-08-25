"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Download, Printer, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { CartItem } from "@/store/cartStore";

interface OrderData {
  customer: {
    name: string;
    wa: string;
    address: string;
    notes: string;
  };
  items: CartItem[];
  total: number;
  date: string;
}

export default function InvoicePage() {
  const params = useParams();
  const [orderData, setOrderData] = useState<OrderData | null>(null);

  useEffect(() => {
    if (params.id) {
      const savedData = sessionStorage.getItem(`order_${params.id}`);
      if (savedData) {
        setOrderData(JSON.parse(savedData));
      }
    }
  }, [params.id]);

  if (!orderData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-foreground/60">Loading receipt...</p>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 font-sans flex flex-col items-center">
      
      {/* Actions (Hidden on Print) */}
      <div className="w-full max-w-3xl flex justify-between items-center mb-6 print-hidden">
        <Link href="/" className="text-foreground/60 hover:text-foreground transition-colors font-medium">
          &larr; Back to Home
        </Link>
        <div className="flex gap-4">
          <button 
            onClick={handlePrint}
            className="bg-white border border-gray-200 text-foreground px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-sm font-medium"
          >
            <Download size={18} />
            Download PDF
          </button>
          <button 
            onClick={handlePrint}
            className="bg-accent text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-accent-dark transition-colors shadow-sm font-medium"
          >
            <Printer size={18} />
            Print Receipt
          </button>
        </div>
      </div>

      {/* Invoice Document */}
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden print-document">
        {/* Header */}
        <div className="bg-foreground text-background p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 className="text-accent w-8 h-8" />
              <h1 className="font-serif text-3xl font-bold tracking-tight">KayLancar.</h1>
            </div>
            <p className="text-background/70 text-sm">Professional Premium Wrappers</p>
          </div>
          <div className="text-left md:text-right">
            <h2 className="text-2xl font-bold tracking-widest uppercase mb-1">Receipt</h2>
            <p className="text-accent font-medium">{params.id}</p>
          </div>
        </div>

        <div className="p-8 md:p-12">
          {/* Info Section */}
          <div className="flex flex-col md:flex-row justify-between gap-8 mb-12">
            <div>
              <h3 className="text-sm font-bold text-foreground/50 uppercase tracking-wider mb-3">Billed To</h3>
              <p className="font-bold text-foreground text-lg">{orderData.customer.name}</p>
              <p className="text-foreground/80 mt-1">{orderData.customer.wa}</p>
              <p className="text-foreground/80 mt-1 max-w-xs">{orderData.customer.address}</p>
            </div>
            <div className="text-left md:text-right">
              <h3 className="text-sm font-bold text-foreground/50 uppercase tracking-wider mb-3">Date</h3>
              <p className="font-medium text-foreground">
                {new Date(orderData.date).toLocaleDateString('en-US', {
                  year: 'numeric', month: 'long', day: 'numeric'
                })}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-12 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="py-4 font-bold text-foreground/50 uppercase tracking-wider text-sm">Item Description</th>
                  <th className="py-4 font-bold text-foreground/50 uppercase tracking-wider text-sm text-center">Qty</th>
                  <th className="py-4 font-bold text-foreground/50 uppercase tracking-wider text-sm text-right">Price</th>
                  <th className="py-4 font-bold text-foreground/50 uppercase tracking-wider text-sm text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {orderData.items.map((item, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-4 font-medium text-foreground">{item.name}</td>
                    <td className="py-4 text-foreground/80 text-center">{item.quantity}</td>
                    <td className="py-4 text-foreground/80 text-right">
                      {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(item.price)}
                    </td>
                    <td className="py-4 font-bold text-foreground text-right">
                      {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(item.price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end mb-12">
            <div className="w-full max-w-sm space-y-4">
              <div className="flex justify-between text-foreground/80">
                <span>Subtotal</span>
                <span>{new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(orderData.total)}</span>
              </div>
              <div className="flex justify-between text-foreground/80 border-b border-gray-100 pb-4">
                <span>Shipping</span>
                <span>TBD</span>
              </div>
              <div className="flex justify-between font-serif font-bold text-3xl text-foreground pt-2">
                <span>Total</span>
                <span>{new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(orderData.total)}</span>
              </div>
            </div>
          </div>

          {/* Footer/Instructions */}
          <div className="border-t border-gray-200 pt-8 text-sm text-foreground/60">
            <p className="font-bold text-foreground mb-2">Payment Instructions:</p>
            <p>Please wait for our Admin via WhatsApp to confirm the shipping costs. Payment details (Bank Transfer) will be provided directly by the Admin.</p>
            {orderData.customer.notes && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <span className="font-bold text-foreground">Order Notes: </span>
                {orderData.customer.notes}
              </div>
            )}
          </div>
        </div>
      </div>
      
    </div>
  );
}
