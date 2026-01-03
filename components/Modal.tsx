"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ModalProps {
        isOpen: boolean;
        onClose: () => void;
        title: string;
        children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
        return (
                <AnimatePresence>
                        {isOpen && (
                                <>
                                        {/* Backdrop */}
                                        <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                onClick={onClose}
                                                style={{
                                                        position: 'fixed',
                                                        top: 0,
                                                        left: 0,
                                                        right: 0,
                                                        bottom: 0,
                                                        background: 'rgba(0, 0, 0, 0.6)',
                                                        backdropFilter: 'blur(8px)',
                                                        zIndex: 1000,
                                                        display: 'flex',
                                                        justifyContent: 'center',
                                                        alignItems: 'center',
                                                        padding: '24px'
                                                }}
                                        >
                                                {/* Modal Content */}
                                                <motion.div
                                                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                                                        animate={{ scale: 1, opacity: 1, y: 0 }}
                                                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="glass-card"
                                                        style={{
                                                                width: '100%',
                                                                maxWidth: '500px',
                                                                background: 'rgba(15, 15, 20, 0.95)',
                                                                padding: '32px',
                                                                position: 'relative',
                                                                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                                                                border: '1px solid rgba(255, 255, 255, 0.1)'
                                                        }}
                                                >
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                                                <h3 style={{ fontSize: '24px', fontWeight: 700 }}>{title}</h3>
                                                                <button
                                                                        onClick={onClose}
                                                                        style={{
                                                                                background: 'none',
                                                                                border: 'none',
                                                                                color: 'var(--text-secondary)',
                                                                                cursor: 'pointer',
                                                                                padding: '4px'
                                                                        }}
                                                                >
                                                                        <X size={24} />
                                                                </button>
                                                        </div>

                                                        {children}
                                                </motion.div>
                                        </motion.div>
                                </>
                        )}
                </AnimatePresence>
        );
}
