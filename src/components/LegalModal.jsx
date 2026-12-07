import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { motion as Motion } from 'framer-motion';

/* חלון משותף להצהרת הנגישות ולמדיניות הפרטיות */
const LegalModal = ({ isOpen, onClose, title, updated, children }) => {
    const closeRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return undefined;
        const previous = document.activeElement;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', onKey);
            previous?.focus?.();
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 text-brand-text" dir="rtl">
            <Motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={onClose}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                aria-hidden="true"
            />
            <Motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="legal-title"
                initial={{ scale: 0.97, opacity: 0, y: 16 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                className="relative bg-white w-full max-w-3xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            >
                <div className="px-6 py-5 border-b-2 border-brand-gold flex justify-between items-center bg-gradient-to-b from-[#1e293b] to-[#0f172a] text-white">
                    <h2 id="legal-title" className="text-xl md:text-2xl font-bold">{title}</h2>
                    <button
                        ref={closeRef}
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                        aria-label={`סגירת ${title}`}
                    >
                        <X size={24} />
                    </button>
                </div>
                <div className="legal-body p-6 md:p-8 overflow-y-auto text-right leading-relaxed text-gray-700 space-y-6">
                    {children}
                    <p className="text-sm text-gray-500 pt-4 border-t border-gray-100">עודכן לאחרונה: {updated}</p>
                </div>
            </Motion.div>
        </div>
    );
};

export const Section = ({ title, children }) => (
    <section>
        <h3 className="text-lg font-bold text-brand-gold mb-2">{title}</h3>
        <div className="space-y-2">{children}</div>
    </section>
);

export default LegalModal;
