"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, BarChart3, BrainCircuit, Shield, ArrowRight, Zap } from "lucide-react";

export default function LandingPage() {
        return (
                <div style={{ minHeight: '100vh', color: 'var(--text-primary)', overflowX: 'hidden' }}>
                        {/* Navbar */}
                        <nav style={{
                                padding: '24px 8%',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                position: 'fixed',
                                top: 0,
                                width: '100%',
                                zIndex: 100,
                                backdropFilter: 'blur(10px)',
                                background: 'rgba(10, 10, 12, 0.7)',
                                borderBottom: '1px solid var(--border-card)'
                        }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{
                                                width: '32px', height: '32px', background: 'var(--accent)',
                                                borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center'
                                        }}>✨</div>
                                        <span style={{ fontSize: '20px', fontWeight: 800 }}>Aura AI</span>
                                </div>
                                <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                                        <Link href="#features" style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Features</Link>
                                        <Link href="#pricing" style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Pricing</Link>
                                        <Link href="/dashboard" className="btn-primary" style={{ padding: '10px 24px', fontSize: '14px' }}>
                                                Launch App
                                        </Link>
                                </div>
                        </nav>

                        {/* Hero Section */}
                        <section style={{
                                padding: '180px 8% 100px',
                                textAlign: 'center',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center'
                        }}>
                                <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8 }}
                                >
                                        <div style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                padding: '8px 16px',
                                                background: 'rgba(255,255,255,0.05)',
                                                borderRadius: '100px',
                                                border: '1px solid var(--border-card)',
                                                fontSize: '12px',
                                                color: 'var(--accent)',
                                                marginBottom: '24px'
                                        }}>
                                                <Sparkles size={14} />
                                                Next Gen AI Infrastructure
                                        </div>
                                        <h1 style={{
                                                fontSize: 'clamp(40px, 8vw, 84px)',
                                                lineHeight: 1.1,
                                                fontWeight: 800,
                                                marginBottom: '24px',
                                                background: 'linear-gradient(to bottom, #fff, rgba(255,255,255,0.7))',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent'
                                        }}>
                                                Harness the Power <br /> of Intelligent Data
                                        </h1>
                                        <p style={{
                                                color: 'var(--text-secondary)',
                                                fontSize: 'clamp(16px, 2vw, 20px)',
                                                maxWidth: '600px',
                                                margin: '0 auto 40px',
                                                lineHeight: 1.6
                                        }}>
                                                Enterprise-grade AI monitoring and generation tools wrapped in a stunning, high-performance interface.
                                        </p>
                                        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                                                <Link href="/dashboard" className="btn-primary" style={{ padding: '16px 32px', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                        Get Started Free <ArrowRight size={18} />
                                                </Link>
                                                <button style={{
                                                        padding: '16px 32px',
                                                        background: 'rgba(255,255,255,0.05)',
                                                        border: '1px solid var(--border-card)',
                                                        borderRadius: '12px',
                                                        color: '#fff',
                                                        fontSize: '16px',
                                                        fontWeight: 600,
                                                        cursor: 'pointer'
                                                }}>
                                                        View Demo
                                                </button>
                                        </div>
                                </motion.div>

                                {/* Floating Preview */}
                                <motion.div
                                        initial={{ opacity: 0, y: 100 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        style={{
                                                marginTop: '80px',
                                                width: '100%',
                                                maxWidth: '1000px',
                                                position: 'relative'
                                        }}
                                >
                                        <div style={{
                                                position: 'absolute',
                                                top: '-20%',
                                                left: '50%',
                                                transform: 'translateX(-50%)',
                                                width: '80%',
                                                height: '300px',
                                                background: 'var(--accent)',
                                                filter: 'blur(150px)',
                                                opacity: 0.15,
                                                zIndex: -1
                                        }}></div>
                                        <div style={{
                                                background: 'rgba(20, 20, 24, 0.8)',
                                                border: '1px solid var(--border-card)',
                                                borderRadius: '24px',
                                                padding: '12px',
                                                backdropFilter: 'blur(20px)',
                                                boxShadow: '0 40px 100px rgba(0,0,0,0.5)'
                                        }}>
                                                <div style={{
                                                        width: '100%',
                                                        aspectRatio: '16/9',
                                                        background: 'linear-gradient(135deg, rgba(88, 101, 242, 0.1) 0%, rgba(0,0,0,0) 100%)',
                                                        borderRadius: '16px',
                                                        display: 'flex',
                                                        justifyContent: 'center',
                                                        alignItems: 'center',
                                                        border: '1px solid rgba(255,255,255,0.05)'
                                                }}>
                                                        <div style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>
                                                                <BarChart3 size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                                                                <p>Interactive Dashboard Preview</p>
                                                        </div>
                                                </div>
                                        </div>
                                </motion.div>
                        </section>

                        {/* Features */}
                        <section id="features" style={{ padding: '100px 8%' }}>
                                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                                        <h2 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '16px' }}>Built for the Future</h2>
                                        <p style={{ color: 'var(--text-secondary)' }}>Everything you need to scale your AI operations.</p>
                                </div>
                                <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                                        gap: '24px'
                                }}>
                                        {[
                                                { icon: Zap, title: "Lightning Fast", desc: "Built with Next.js 15 for sub-second page loads and instant interactions." },
                                                { icon: BrainCircuit, title: "Neural Analytics", desc: "Advanced data processing metrics visualized through stunning interactive charts." },
                                                { icon: Shield, title: "Secure by Design", desc: "Enterprise-level encryption and access management for your sensitive AI models." }
                                        ].map((feature, i) => (
                                                <div key={i} className="glass-card" style={{ padding: '32px' }}>
                                                        <div style={{
                                                                width: '48px', height: '48px', background: 'rgba(88, 101, 242, 0.1)',
                                                                borderRadius: '12px', display: 'flex', justifyContent: 'center',
                                                                alignItems: 'center', color: 'var(--accent)', marginBottom: '20px'
                                                        }}>
                                                                <feature.icon size={24} />
                                                        </div>
                                                        <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px' }}>{feature.title}</h3>
                                                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '14px' }}>{feature.desc}</p>
                                                </div>
                                        ))}
                                </div>
                        </section>

                        {/* Footer */}
                        <footer style={{
                                padding: '60px 8%',
                                borderTop: '1px solid var(--border-card)',
                                textAlign: 'center',
                                color: 'var(--text-secondary)',
                                fontSize: '14px'
                        }}>
                                <p>© 2026 Aura AI Showcase Project. Built with Antigravity.</p>
                        </footer>
                </div>
        );
}
