"use client";

import Link from "next/link";
import {
        LayoutDashboard,
        MessageSquare,
        Image as ImageIcon,
        Zap,
        Settings,
        HelpCircle,
        BrainCircuit
} from "lucide-react";

const menuItems = [
        { icon: LayoutDashboard, label: "Dashboard", href: "/", active: true },
        { icon: BrainCircuit, label: "AI Models", href: "#" },
        { icon: MessageSquare, label: "Chatbot", href: "#" },
        { icon: ImageIcon, label: "Image Gen", href: "#" },
        { icon: Zap, label: "Workflows", href: "#" },
];

const secondaryItems = [
        { icon: Settings, label: "Settings", href: "#" },
        { icon: HelpCircle, label: "Support", href: "#" },
];

export default function Sidebar() {
        return (
                <div className="glass-sidebar" style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{ padding: '32px 24px', flex: 1, overflowY: 'auto' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
                                        <div style={{
                                                width: '40px',
                                                height: '40px',
                                                background: 'var(--accent)',
                                                borderRadius: '10px',
                                                display: 'flex',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                fontSize: '20px',
                                                boxShadow: '0 0 15px var(--accent-glow)'
                                        }}>
                                                ✨
                                        </div>
                                        <h2 style={{ fontSize: '24px', fontWeight: 800 }}>Aura AI</h2>
                                </div>

                                <nav>
                                        <div style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px', paddingLeft: '16px' }}>
                                                Main Menu
                                        </div>
                                        {menuItems.map((item) => (
                                                <Link key={item.label} href={item.href} className={`sidebar-item ${item.active ? 'active' : ''}`}>
                                                        <item.icon size={20} />
                                                        <span>{item.label}</span>
                                                </Link>
                                        ))}

                                        <div style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '32px', marginBottom: '16px', paddingLeft: '16px' }}>
                                                System
                                        </div>
                                        {secondaryItems.map((item) => (
                                                <Link key={item.label} href={item.href} className="sidebar-item">
                                                        <item.icon size={20} />
                                                        <span>{item.label}</span>
                                                </Link>
                                        ))}
                                </nav>
                        </div>

                        <div style={{ padding: '24px', borderTop: '1px solid var(--border-card)' }}>
                                <div className="glass-card" style={{ padding: '16px', fontSize: '14px' }}>
                                        <div style={{ fontWeight: 600, marginBottom: '4px' }}>Pro Plan</div>
                                        <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '12px' }}>Unlock all AI models</div>
                                        <button className="btn-primary" style={{ width: '100%', fontSize: '12px', padding: '8px' }}>Upgrade</button>
                                </div>
                        </div>
                </div>
        );
}
