"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import {
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Zap,
  Cpu,
  MoreVertical,
  Activity,
  Layers,
  Terminal,
  Cpu as CpuIcon
} from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { label: "Total GPU Usage", value: "2.4 TB", change: "+12.5%", positive: true, icon: Cpu },
  { label: "Active Nodes", value: "1,204", change: "+4.3%", positive: true, icon: Activity },
  { label: "AI Requests", value: "145.2k", change: "-2.1%", positive: false, icon: Zap },
  { label: "Active Users", value: "8,942", change: "+18.2%", positive: true, icon: Users },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Dashboard Overview</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome back! Here's what's happening today.</p>
        </div>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} />
          New Project
        </button>
      </div>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '24px',
        marginBottom: '40px'
      }}>
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={itemVariants} className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: 'var(--accent)'
              }}>
                <stat.icon size={20} />
              </div>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                <MoreVertical size={16} />
              </button>
            </div>
            <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>{stat.label}</div>
            <div style={{ fontSize: '24px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '12px' }}>
              {stat.value}
              <span style={{
                fontSize: '12px',
                fontWeight: 500,
                color: stat.positive ? '#10b981' : '#ef4444',
                background: stat.positive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                padding: '2px 8px',
                borderRadius: '100px',
                display: 'flex',
                alignItems: 'center',
                gap: '2px'
              }}>
                {stat.positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {stat.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Charts / Area */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '24px'
      }}>
        <motion.div variants={itemVariants} className="glass-card" style={{ minHeight: '300px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '20px' }}>Performance Analytics</h3>
            <select style={{
              background: 'rgba(255, 255, 255, 0.05)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-card)',
              borderRadius: '6px',
              padding: '4px 12px',
              fontSize: '12px'
            }}>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>

          {/* Animated SVG Chart */}
          <div style={{ position: 'relative', width: '100%', height: '200px' }}>
            <svg viewBox="0 0 1000 200" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              {[0, 50, 100, 150, 200].map((y) => (
                <line
                  key={y}
                  x1="0" y1={y} x2="1000" y2={y}
                  stroke="rgba(255,255,255,0.03)"
                  strokeWidth="1"
                />
              ))}

              {/* Area */}
              <motion.path
                d="M 0 180 Q 150 50, 300 120 T 600 80 T 1000 150 L 1000 200 L 0 200 Z"
                fill="url(#chartGradient)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />

              {/* Line */}
              <motion.path
                d="M 0 180 Q 150 50, 300 120 T 600 80 T 1000 150"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />

              {/* Data Points */}
              {[
                { x: 0, y: 180 }, { x: 300, y: 120 }, { x: 600, y: 80 }, { x: 1000, y: 150 }
              ].map((point, i) => (
                <motion.circle
                  key={i}
                  cx={point.x}
                  cy={point.y}
                  r="4"
                  fill="var(--bg-dark)"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.5 + (i * 0.1) }}
                />
              ))}
            </svg>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="glass-card">
          <h3 style={{ fontSize: '20px', marginBottom: '24px' }}>Recent Jobs</h3>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{
              display: 'flex',
              gap: '12px',
              padding: '12px 0',
              borderBottom: i !== 3 ? '1px solid var(--border-card)' : 'none'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: 'var(--accent)',
                borderRadius: '6px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: '16px'
              }}>
                🤖
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>Training_V3.model</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>2 mins ago • Neural Network</div>
              </div>
              <div style={{ fontSize: '12px', color: '#10b981' }}>Done</div>
            </div>
          ))}
          <button style={{
            width: '100%',
            marginTop: '20px',
            background: 'none',
            border: '1px solid var(--border-card)',
            color: 'var(--text-primary)',
            padding: '10px',
            borderRadius: '8px',
            fontSize: '13px',
            cursor: 'pointer'
          }}>
            View All History
          </button>
        </motion.div>
      </div>

      {/* New Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create AI Model"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>Model Name</label>
            <input
              type="text"
              placeholder="e.g. NeuralOptimizer V4"
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-card)',
                padding: '12px',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '14px'
              }}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>Framework</label>
              <select style={{
                width: '100%',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-card)',
                padding: '12px',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '14px'
              }}>
                <option>PyTorch</option>
                <option>TensorFlow</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>Cluster</label>
              <select style={{
                width: '100%',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-card)',
                padding: '12px',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '14px'
              }}>
                <option>US-East-1</option>
                <option>EU-West-2</option>
              </select>
            </div>
          </div>
          <div style={{ background: 'rgba(88, 101, 242, 0.05)', padding: '16px', borderRadius: '12px', border: '1px dashed rgba(88, 101, 242, 0.3)' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: 'var(--accent)', fontSize: '14px' }}>
              <Zap size={18} />
              <span>Estimated Cost: 1.2 GPU/hr</span>
            </div>
          </div>
          <button
            className="btn-primary"
            style={{ width: '100%', padding: '14px' }}
            onClick={() => setIsModalOpen(false)}
          >
            Deploy Model
          </button>
        </div>
      </Modal>
    </motion.div>
  );
}
