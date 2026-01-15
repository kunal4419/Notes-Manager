'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2, Shield, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Modern Task Management
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            A production-ready full-stack application with authentication, task management, and a beautiful UI
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/register">
              <Button size="lg" className="text-lg">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-lg">
                Sign In
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
            <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure Authentication</h3>
            <p className="text-muted-foreground">
              JWT-based authentication with bcrypt password hashing and secure token storage
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <CheckCircle2 className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Task Management</h3>
            <p className="text-muted-foreground">
              Full CRUD operations with real-time search, filtering, and status tracking
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
            <div className="h-12 w-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-pink-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Modern Stack</h3>
            <p className="text-muted-foreground">
              Built with Next.js, TypeScript, Tailwind CSS, and Express.js for scalability
            </p>
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-24 text-center"
        >
          <h2 className="text-3xl font-bold mb-8">Built With Modern Technologies</h2>
          <div className="flex flex-wrap justify-center gap-6 text-muted-foreground">
            <div className="px-6 py-3 bg-white rounded-lg shadow border border-slate-200">
              Next.js 15
            </div>
            <div className="px-6 py-3 bg-white rounded-lg shadow border border-slate-200">
              TypeScript
            </div>
            <div className="px-6 py-3 bg-white rounded-lg shadow border border-slate-200">
              Tailwind CSS
            </div>
            <div className="px-6 py-3 bg-white rounded-lg shadow border border-slate-200">
              Express.js
            </div>
            <div className="px-6 py-3 bg-white rounded-lg shadow border border-slate-200">
              MongoDB
            </div>
            <div className="px-6 py-3 bg-white rounded-lg shadow border border-slate-200">
              shadcn/ui
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
