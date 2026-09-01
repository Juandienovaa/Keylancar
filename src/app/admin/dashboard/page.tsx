"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Settings, 
  LogOut, 
  CheckCircle, 
  Receipt,
  Search,
  Menu,
  Package,
  TrendingUp,
  Clock,
  CheckCircle2,
  PackageOpen,
  Loader2,
  Star,
  Award
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type OrderStatus = "PENDING" | "SUCCESS" | "CANCELED";
type ProductStatus = "ACTIVE" | "INACTIVE";

interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  wa_number: string;
  total_amount: number;
  status: OrderStatus;
  created_at: string;
}

type Tab = "overview" | "orders";

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [revenueData, setRevenueData] = useState<{date: string, total: number}[]>([]);
  const [topProducts, setTopProducts] = useState<{id: string, name: string, quantity: number, revenue: number}[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      
      const [ordersRes, itemsRes, productsRes] = await Promise.all([
        supabase.from('orders').select('*').order('created_at', { ascending: false }),
        supabase.from('order_items').select('*'),
        supabase.from('products').select('*')
      ]);

      if (ordersRes.data) {
        setOrders(ordersRes.data as Order[]);
        
        // Aggregate Revenue Data (Chronological)
        const dailyRev: Record<string, number> = {};
        [...ordersRes.data].reverse().forEach(o => {
          if (o.status === "SUCCESS") {
            const dateStr = new Date(o.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
            dailyRev[dateStr] = (dailyRev[dateStr] || 0) + Number(o.total_amount);
          }
        });
        const revArray = Object.keys(dailyRev).map(date => ({ date, total: dailyRev[date] }));
        setRevenueData(revArray);
      }

      if (itemsRes.data && productsRes.data && ordersRes.data) {
        // Aggregate Top Products
        const successOrderIds = new Set(ordersRes.data.filter(o => o.status === 'SUCCESS').map(o => o.id));
        const productMap: Record<string, any> = {};
        
        productsRes.data.forEach(p => {
          productMap[p.id] = { id: p.id, name: p.name, quantity: 0, revenue: 0 };
        });
        
        itemsRes.data.forEach(item => {
          if (successOrderIds.has(item.order_id)) {
            if (!productMap[item.product_id]) {
               productMap[item.product_id] = { id: item.product_id, name: 'Produk Terhapus', quantity: 0, revenue: 0 };
            }
            productMap[item.product_id].quantity += item.quantity;
            productMap[item.product_id].revenue += item.subtotal;
          }
        });
        
        const sortedProducts = Object.values(productMap)
          .filter(p => p.quantity > 0)
          .sort((a, b) => b.quantity - a.quantity)
          .slice(0, 5);
          
        setTopProducts(sortedProducts);
      }
      
      setLoading(false);
    }
    
    fetchData();

    // Supabase Realtime Subscription
    const channel = supabase
      .channel('public-orders')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'orders' },
        (payload) => {
          setOrders((prevOrders) => [payload.new as Order, ...prevOrders]);
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'orders' },
        (payload) => {
          setOrders((prevOrders) =>
            prevOrders.map((order) =>
              order.id === payload.new.id ? (payload.new as Order) : order
            )
          );
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(Number(price));
  };

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(dateString));
  };

  const handleConfirmPayment = async (orderId: string) => {
    // Optimistic UI update
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: "SUCCESS" } : order
      )
    );

    // Actual Supabase update
    const { error } = await supabase
      .from('orders')
      .update({ status: 'SUCCESS' })
      .eq('id', orderId);
      
    if (error) {
      console.error("Failed to update order:", error);
      // Ideally revert state here, or show an error toast
    }
  };

  // Financial Metrics Calculations
  const totalRevenue = orders
    .filter((o) => o.status === "SUCCESS")
    .reduce((sum, o) => sum + Number(o.total_amount), 0);

  const pendingRevenue = orders
    .filter((o) => o.status === "PENDING")
    .reduce((sum, o) => sum + Number(o.total_amount), 0);

  const totalOrdersCount = orders.length;
  const successfulOrdersCount = orders.filter((o) => o.status === "SUCCESS").length;

  return (
    <div className="min-h-screen w-full bg-[#FDFBF7] flex font-sans text-foreground">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed md:sticky top-0 left-0 z-50 h-screen ${
          isSidebarOpen ? "translate-x-0 w-64" : "-translate-x-full w-64 md:translate-x-0 md:w-20"
        } transition-all duration-300 bg-white border-r border-gray-200 flex flex-col shrink-0 shadow-2xl md:shadow-none`}
      >
        <div className="h-16 flex items-center px-4 border-b border-gray-200 shrink-0">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center shrink-0 shadow-sm">
            <span className="text-white font-serif font-bold text-lg">K</span>
          </div>
          <span className={`ml-3 font-serif font-bold text-lg whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0"}`}>
            KayLancar
          </span>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
          <button 
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center px-3 py-2.5 rounded-lg group transition-all ${
              activeTab === "overview" ? "bg-accent/10 text-accent font-medium shadow-sm" : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <LayoutDashboard className={`w-5 h-5 shrink-0 ${activeTab === "overview" ? "text-accent" : "text-gray-400 group-hover:text-gray-600"}`} />
            <span className={`ml-3 whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0 md:opacity-0"}`}>
              Overview
            </span>
          </button>
          
          <button 
            onClick={() => setActiveTab("orders")}
            className={`w-full flex items-center px-3 py-2.5 rounded-lg group transition-all ${
              activeTab === "orders" ? "bg-accent/10 text-accent font-medium shadow-sm" : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <ShoppingCart className={`w-5 h-5 shrink-0 ${activeTab === "orders" ? "text-accent" : "text-gray-400 group-hover:text-gray-600"}`} />
            <span className={`ml-3 whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0 md:opacity-0"}`}>
              Orders
            </span>
            {orders.filter(o => o.status === "PENDING").length > 0 && isSidebarOpen && (
              <span className="ml-auto bg-accent text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {orders.filter(o => o.status === "PENDING").length}
              </span>
            )}
          </button>


          <button className="w-full flex items-center px-3 py-2.5 text-gray-500 hover:bg-gray-100 rounded-lg group transition-colors">
            <Settings className="w-5 h-5 shrink-0 text-gray-400 group-hover:text-gray-600" />
            <span className={`ml-3 font-medium whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0 md:opacity-0"}`}>
              Settings
            </span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-200 bg-gray-50/50 shrink-0">
          <Link href="/admin/login" className="flex items-center px-3 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors group">
            <LogOut className="w-5 h-5 shrink-0 group-hover:text-red-700" />
            <span className={`ml-3 font-medium whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0 md:opacity-0"}`}>
              Logout
            </span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center justify-between px-6 shrink-0 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-xl font-serif font-bold hidden sm:block capitalize">
              {activeTab} Management
            </h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-600 font-medium bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Today, {new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date())}
            </div>
            
            <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-foreground">Ibelreksa</p>
                <p className="text-xs text-gray-500">Super Admin</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-accent font-bold">
                IB
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-4 sm:p-6 lg:p-8 pb-24">
          
          {loading ? (
            <div className="h-full w-full flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-accent" />
            </div>
          ) : (
            <>
              {/* OVERVIEW TAB */}
              {activeTab === "overview" && (
                <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex justify-between items-end mb-8">
                    <div>
                      <h2 className="text-2xl font-serif font-bold text-foreground">Financial Overview</h2>
                      <p className="text-gray-500 mt-1">Track your daily omzet and order metrics.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Total Revenue Card */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <TrendingUp className="w-16 h-16 text-green-600" />
                      </div>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                          <TrendingUp className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500">Total Revenue</p>
                          <p className="text-xs text-green-600 font-medium">From SUCCESS orders</p>
                        </div>
                      </div>
                      <h3 className="text-3xl font-bold text-foreground">{formatPrice(totalRevenue)}</h3>
                    </div>

                    {/* Pending Revenue Card */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Clock className="w-16 h-16 text-yellow-600" />
                      </div>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                          <Clock className="w-6 h-6 text-yellow-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500">Pending Revenue</p>
                          <p className="text-xs text-yellow-600 font-medium">Potential income</p>
                        </div>
                      </div>
                      <h3 className="text-3xl font-bold text-foreground">{formatPrice(pendingRevenue)}</h3>
                    </div>

                    {/* Total Orders Card */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <PackageOpen className="w-16 h-16 text-blue-600" />
                      </div>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                          <PackageOpen className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500">Total Orders</p>
                          <p className="text-xs text-blue-600 font-medium">All time</p>
                        </div>
                      </div>
                      <h3 className="text-3xl font-bold text-foreground">{totalOrdersCount}</h3>
                    </div>

                    {/* Successful Orders Card */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <CheckCircle2 className="w-16 h-16 text-accent" />
                      </div>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                          <CheckCircle2 className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500">Successful Orders</p>
                          <p className="text-xs text-accent font-medium">Completed</p>
                        </div>
                      </div>
                      <h3 className="text-3xl font-bold text-foreground">{successfulOrdersCount}</h3>
                    </div>
                  </div>

                  {/* CHARTS AND TOP PRODUCTS ROW */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
                    {/* Revenue Chart */}
                    <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                      <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-accent" />
                        Grafik Penjualan
                      </h3>
                      <div className="h-[300px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={revenueData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                            <YAxis 
                              axisLine={false} 
                              tickLine={false} 
                              tick={{ fontSize: 12, fill: '#6B7280' }}
                              tickFormatter={(value) => `Rp ${value / 1000}k`}
                            />
                            <Tooltip 
                              formatter={(value: any) => [formatPrice(Number(value) || 0), "Omzet"]}
                              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Line 
                              type="monotone" 
                              dataKey="total" 
                              stroke="#F17623" 
                              strokeWidth={3}
                              dot={{ r: 4, fill: '#F17623', strokeWidth: 2, stroke: '#fff' }}
                              activeDot={{ r: 6, strokeWidth: 0 }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                        {revenueData.length === 0 && (
                          <div className="absolute inset-0 flex items-center justify-center bg-white/80">
                            <p className="text-gray-500 font-medium">Belum ada data penjualan</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Top Products */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col">
                      <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
                        <Award className="w-5 h-5 text-yellow-500" />
                        Produk Terlaris
                      </h3>
                      <div className="space-y-5 flex-1">
                        {topProducts.length > 0 ? topProducts.map((product, index) => (
                          <div key={product.id} className="flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 shadow-sm
                                ${index === 0 ? 'bg-yellow-100 text-yellow-700' : 
                                  index === 1 ? 'bg-gray-100 text-gray-700' : 
                                  index === 2 ? 'bg-orange-100 text-orange-700' : 
                                  'bg-blue-50 text-blue-700'}
                              `}>
                                {index + 1}
                              </div>
                              <div>
                                <p className="font-semibold text-gray-900 text-sm max-w-[120px] sm:max-w-[150px] truncate">{product.name}</p>
                                <p className="text-xs text-gray-500 font-medium">{product.quantity} terjual</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-gray-900 text-sm">{formatPrice(product.revenue)}</p>
                            </div>
                          </div>
                        )) : (
                          <div className="h-full flex flex-col items-center justify-center text-center">
                            <PackageOpen className="w-10 h-10 text-gray-200 mb-3" />
                            <p className="text-sm text-gray-500">Belum ada data produk terjual.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ORDERS TAB */}
              {activeTab === "orders" && (
                <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <h2 className="text-2xl font-serif font-bold text-foreground">WA Orders</h2>
                      <p className="text-gray-500 mt-1">Manage manual WhatsApp checkouts.</p>
                    </div>
                    <div className="relative max-w-xs w-full sm:w-64 hidden sm:block">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input 
                        type="text"
                        placeholder="Search orders..."
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-gray-50/80 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                            <th className="py-4 px-4">Order Number</th>
                            <th className="py-4 px-4">Date</th>
                            <th className="py-4 px-4">Customer Name</th>
                            <th className="py-4 px-4">WA Number</th>
                            <th className="py-4 px-4">Total Price</th>
                            <th className="py-4 px-4">Status</th>
                            <th className="py-4 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {orders.map((order) => (
                            <tr key={order.id} className="hover:bg-gray-50/50 transition-colors group">
                              <td className="py-4 px-4 font-medium text-foreground whitespace-nowrap">{order.order_number}</td>
                              <td className="py-4 px-4 text-sm text-gray-500 whitespace-nowrap">{formatDate(order.created_at)}</td>
                              <td className="py-4 px-4 text-sm text-gray-800 font-medium whitespace-nowrap">{order.customer_name}</td>
                              <td className="py-4 px-4 text-sm text-gray-600 whitespace-nowrap">
                                <a href={`https://wa.me/${order.wa_number.replace('+', '')}`} target="_blank" rel="noreferrer" className="hover:text-accent hover:underline decoration-accent/30 underline-offset-4 transition-colors">
                                  {order.wa_number}
                                </a>
                              </td>
                              <td className="py-4 px-4 font-bold text-gray-900 whitespace-nowrap">
                                {formatPrice(order.total_amount)}
                              </td>
                              <td className="py-4 px-4 whitespace-nowrap">
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide border
                                  ${order.status === "SUCCESS" 
                                    ? "bg-green-50 text-green-700 border-green-200" 
                                    : order.status === "PENDING"
                                    ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                    : "bg-red-50 text-red-700 border-red-200"
                                  }
                                `}>
                                  {order.status === "SUCCESS" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                                  {order.status === "PENDING" && <Clock className="w-3 h-3 mr-1" />}
                                  {order.status}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-right whitespace-nowrap">
                                {order.status === "PENDING" ? (
                                  <button 
                                    onClick={() => handleConfirmPayment(order.id)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent hover:bg-accent-dark text-white text-sm font-medium rounded-lg transition-all shadow-sm hover:shadow active:scale-95"
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                    Confirm
                                  </button>
                                ) : (
                                  <Link 
                                    href={`/invoice/${order.id}`}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 hover:bg-gray-50 text-foreground text-sm font-medium rounded-lg transition-all shadow-sm"
                                  >
                                    <Receipt className="w-4 h-4 text-gray-500" />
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
                      <div className="py-16 flex flex-col items-center justify-center text-center">
                        <PackageOpen className="w-16 h-16 text-gray-300 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No orders found</h3>
                        <p className="text-gray-500 mt-1">There are currently no WhatsApp orders to display.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}


            </>
          )}

        </div>
      </main>
    </div>
  );
}
