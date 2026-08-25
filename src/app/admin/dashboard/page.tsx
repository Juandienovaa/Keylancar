"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Settings, 
  LogOut, 
  CheckCircle, 
  Receipt,
  Search,
  Menu
} from "lucide-react";

// Mock Orders Data
const initialOrders = [
  {
    id: "ORD-2026-08A1",
    customerName: "Budi Santoso",
    phone: "6281234567890",
    totalItems: 5,
    totalPrice: 75000,
    status: "Pending",
  },
  {
    id: "ORD-2026-08A2",
    customerName: "Siti Aminah",
    phone: "6289876543210",
    totalItems: 12,
    totalPrice: 180000,
    status: "Success",
  },
  {
    id: "ORD-2026-08A3",
    customerName: "Ahmad Dahlan",
    phone: "6281112223334",
    totalItems: 3,
    totalPrice: 45000,
    status: "Pending",
  },
];

export default function AdminDashboard() {
  const [orders, setOrders] = useState(initialOrders);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleConfirmPayment = async (orderId: string) => {
    // In a real app, you would make an API call here (e.g., PUT /api/orders/[id])
    // Mocking the update locally:
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: "Success" } : order
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-foreground">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? "w-64" : "w-0 md:w-20"
        } transition-all duration-300 bg-white border-r border-gray-200 flex flex-col overflow-hidden shrink-0`}
      >
        <div className="h-16 flex items-center px-4 border-b border-gray-200">
          <div className="w-8 h-8 bg-accent rounded flex items-center justify-center shrink-0">
            <span className="text-white font-serif font-bold text-lg">K</span>
          </div>
          <span className={`ml-3 font-serif font-bold text-lg whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0"}`}>
            KayLancar
          </span>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-2">
          <Link href="/admin/dashboard" className="flex items-center px-3 py-2.5 bg-accent/10 text-accent rounded-lg group">
            <LayoutDashboard className="w-5 h-5 shrink-0" />
            <span className={`ml-3 font-medium whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0 md:opacity-0"}`}>
              Dashboard
            </span>
          </Link>
          <button className="w-full flex items-center px-3 py-2.5 text-gray-500 hover:bg-gray-100 rounded-lg group transition-colors">
            <ShoppingCart className="w-5 h-5 shrink-0" />
            <span className={`ml-3 font-medium whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0 md:opacity-0"}`}>
              Orders
            </span>
          </button>
          <button className="w-full flex items-center px-3 py-2.5 text-gray-500 hover:bg-gray-100 rounded-lg group transition-colors">
            <Settings className="w-5 h-5 shrink-0" />
            <span className={`ml-3 font-medium whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0 md:opacity-0"}`}>
              Settings
            </span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <Link href="/admin/login" className="flex items-center px-3 py-2.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
            <LogOut className="w-5 h-5 shrink-0" />
            <span className={`ml-3 font-medium whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0 md:opacity-0"}`}>
              Logout
            </span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-xl font-serif font-bold hidden sm:block">Orders Management</h1>
          </div>
          
          <div className="relative w-full max-w-xs hidden md:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text"
              placeholder="Search orders..."
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
            />
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-500">
                    <th className="py-4 px-6 font-semibold">Order ID</th>
                    <th className="py-4 px-6 font-semibold">Customer</th>
                    <th className="py-4 px-6 font-semibold">Phone (WA)</th>
                    <th className="py-4 px-6 font-semibold">Total Items</th>
                    <th className="py-4 px-6 font-semibold">Total Price</th>
                    <th className="py-4 px-6 font-semibold">Status</th>
                    <th className="py-4 px-6 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-4 px-6 font-medium text-foreground">{order.id}</td>
                      <td className="py-4 px-6 text-gray-600">{order.customerName}</td>
                      <td className="py-4 px-6 text-gray-600">+{order.phone}</td>
                      <td className="py-4 px-6 text-gray-600">{order.totalItems}</td>
                      <td className="py-4 px-6 text-gray-900 font-medium">
                        {formatPrice(order.totalPrice)}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold
                          ${order.status === "Success" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}
                        `}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        {order.status === "Pending" ? (
                          <button 
                            onClick={() => handleConfirmPayment(order.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent hover:bg-accent-dark text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Confirm
                          </button>
                        ) : (
                          <Link 
                            href={`/invoice/${order.id}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-foreground hover:bg-foreground/90 text-background text-sm font-medium rounded-lg transition-colors shadow-sm"
                          >
                            <Receipt className="w-4 h-4" />
                            Receipt
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {orders.length === 0 && (
              <div className="py-12 text-center text-gray-500">
                No orders found.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
