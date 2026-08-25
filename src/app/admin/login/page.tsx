"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock authentication
    if (username === "admin" && password === "admin123") {
      setError("");
      router.push("/admin/dashboard");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-foreground text-background p-8 flex flex-col items-center">
          <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-serif font-bold text-center">Admin Portal</h1>
          <p className="text-sm opacity-80 mt-2 font-sans">Secure login to manage orders</p>
        </div>
        
        <form onSubmit={handleLogin} className="p-8 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm text-center font-sans">
              {error}
            </div>
          )}
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground font-sans">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all font-sans"
              placeholder="Enter username"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground font-sans">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all font-sans"
              placeholder="Enter password"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-accent hover:bg-accent-dark text-white font-bold py-3 rounded-xl transition-colors font-sans shadow-md"
          >
            Sign In
          </button>
        </form>
      </div>
      
      <p className="mt-8 text-sm text-gray-400 font-sans">
        &copy; {new Date().getFullYear()} PT. KayLancar. All rights reserved.
      </p>
    </div>
  );
}
