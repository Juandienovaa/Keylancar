"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, ArrowLeft, Loader2, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMessage(
        error.message === "Invalid login credentials" 
          ? "Kredensial tidak valid. Periksa kembali email dan kata sandi Anda." 
          : error.message
      );
      setIsLoading(false);
    } else {
      router.push("/admin/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex text-foreground font-sans bg-white selection:bg-accent/30">
      
      {/* Left Section - Visual/Brand (Hidden on Mobile) */}
      <div className="hidden lg:flex w-[45%] bg-foreground relative overflow-hidden items-center justify-center p-12">
        {/* Abstract Background Shapes */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-accent/20 blur-[120px] rounded-full mix-blend-screen animate-pulse duration-1000"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-600/20 blur-[100px] rounded-full mix-blend-screen"></div>
        
        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="relative z-10 w-full max-w-lg text-white">
          <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-accent/20">
            <span className="text-3xl font-serif font-bold text-white">K</span>
          </div>
          <h1 className="text-5xl font-serif font-bold leading-tight mb-6">
            Sistem Manajemen<br/>KayLancar
          </h1>
          <p className="text-lg text-white/60 leading-relaxed font-light mb-16 max-w-md">
            Portal admin eksklusif untuk memantau omzet, mengelola pesanan WhatsApp, dan mengatur inventaris produk dengan mudah dan terpusat.
          </p>
          
          <div className="flex items-center gap-4 text-white/40 text-sm font-medium">
            <ShieldCheck className="w-5 h-5" />
            <span>Akses Terenkripsi & Sistem Aman</span>
          </div>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className="w-full lg:w-[55%] flex flex-col relative bg-white">
        
        {/* Back Button */}
        <div className="absolute top-6 left-6 lg:top-10 lg:left-10 z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-foreground transition-colors group px-4 py-2.5 rounded-full hover:bg-gray-50 border border-transparent hover:border-gray-200">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-semibold">Kembali ke Beranda</span>
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center p-6 sm:p-12 mt-12 lg:mt-0">
          <div className="w-full max-w-[420px] space-y-10">
            
            <div className="text-center lg:text-left space-y-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">Selamat Datang</h2>
              <p className="text-gray-500 text-sm sm:text-base">Masukkan email dan kata sandi Anda untuk masuk ke dasbor admin.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              
              {errorMessage && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-sm text-red-600 font-medium flex gap-3 items-start animate-in fade-in zoom-in-95 duration-300">
                  <div className="mt-0.5 shrink-0"><Lock className="w-4 h-4" /></div>
                  <p>{errorMessage}</p>
                </div>
              )}

              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-900 block">
                    Alamat Email
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-accent transition-colors">
                      <Mail className="h-5 w-5" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full pl-11 pr-4 py-4 bg-gray-50/50 border border-gray-200 rounded-2xl text-gray-900 focus:bg-white focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all sm:text-sm outline-none font-medium placeholder:text-gray-400"
                      placeholder="admin@kaylancar.com"
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-gray-900 block">
                      Kata Sandi
                    </label>
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-accent transition-colors">
                      <Lock className="h-5 w-5" />
                    </div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="block w-full pl-11 pr-4 py-4 bg-gray-50/50 border border-gray-200 rounded-2xl text-gray-900 focus:bg-white focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all sm:text-sm outline-none font-medium placeholder:text-gray-400"
                      placeholder="••••••••"
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-foreground hover:bg-black text-white font-semibold py-4 px-4 rounded-2xl transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-xl shadow-black/5 mt-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-accent" />
                    <span className="text-white">Otentikasi...</span>
                  </>
                ) : (
                  <span className="text-white">Masuk ke Dasbor</span>
                )}
              </button>
            </form>
            
            <div className="text-center lg:text-left pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-400 font-medium">
                &copy; {new Date().getFullYear()} PT. KayLancar. Hak cipta dilindungi.
              </p>
            </div>
            
          </div>
        </div>
      </div>
      
    </div>
  );
}
