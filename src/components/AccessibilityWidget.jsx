import React, { useState, useEffect } from 'react';
import { Type, ZoomIn, ZoomOut, Sun, Link, X, Loader } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';

/* the international symbol of access: a figure with open arms inside a ring */
const AccessIcon = ({ className = '' }) => (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.6" opacity="0.55" />
        <circle cx="16" cy="8.6" r="2.3" fill="currentColor" />
        <path d="M8.5 12.2c2.4.7 4.9 1.1 7.5 1.1s5.1-.4 7.5-1.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M16 13.4v5.2M16 18.6l-3 6M16 18.6l3 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const AccessibilityWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [settings, setSettings] = useState({
        fontSize: 100, // percentage
        contrast: 'normal', // normal, high-contrast, black-white
        highlightLinks: false,
        readableFont: false,
    });

    // Apply settings to document
    useEffect(() => {
        const root = document.documentElement;

        // Font Size
        root.style.fontSize = `${settings.fontSize}%`;

        // Contrast
        document.body.classList.remove('acc-high-contrast', 'acc-black-white');
        if (settings.contrast !== 'normal') {
            document.body.classList.add(`acc-${settings.contrast}`);
        }

        // Highlight Links
        document.body.classList.toggle('acc-highlight-links', settings.highlightLinks);

        // Portable Font
        document.body.classList.toggle('acc-readable-font', settings.readableFont);

    }, [settings]);

    const resetSettings = () => {
        setSettings({
            fontSize: 100,
            contrast: 'normal',
            highlightLinks: false,
            readableFont: false,
        });
    };

    const toggleOpen = () => setIsOpen(!isOpen);

    return (
        <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[100] font-sans dir-rtl">
            {/* Toggle Button */}
            {!isOpen && (
                <button
                    onClick={toggleOpen}
                    className="group relative w-14 h-14 md:w-[60px] md:h-[60px] rounded-full p-[2px] bg-gradient-to-br from-[#e8c891] via-brand-gold to-[#8a6a3f] shadow-[0_8px_24px_rgba(15,23,42,0.35)] hover:shadow-[0_10px_30px_rgba(193,155,108,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-gold/50"
                    aria-label="פתח תפריט נגישות"
                >
                    <span className="flex w-full h-full items-center justify-center rounded-full bg-gradient-to-b from-[#1e293b] to-[#0f172a] text-[#e8c891] group-hover:text-white transition-colors duration-300">
                        <AccessIcon className="w-8 h-8 md:w-9 md:h-9" />
                    </span>
                </button>
            )}

            {/* Widget Panel */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <Motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/20 backdrop-blur-[1px] z-[90]"
                            onClick={toggleOpen}
                        />

                        <Motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="absolute right-0 bottom-0 origin-bottom-right bg-white rounded-2xl shadow-2xl w-[90vw] max-w-[320px] overflow-hidden border border-gray-100 z-[100]"
                        >
                            {/* Header */}
                            <div className="bg-gradient-to-b from-[#1e293b] to-[#0f172a] text-white p-4 flex justify-between items-center border-b-2 border-brand-gold">
                                <h3 className="font-bold flex items-center gap-2">
                                    <AccessIcon className="w-6 h-6 text-[#e8c891]" />
                                    תפריט נגישות
                                </h3>
                                <button onClick={toggleOpen} className="hover:bg-white/20 p-1 rounded-full transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Controls */}
                            <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">

                                {/* Text Size */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <Type className="w-4 h-4" />
                                        גודל טקסט
                                    </label>
                                    <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
                                        <button
                                            onClick={() => setSettings(s => ({ ...s, fontSize: Math.max(80, s.fontSize - 10) }))}
                                            className="flex-1 bg-white shadow-sm py-2 rounded-md hover:bg-gray-50 flex justify-center items-center"
                                            title="הקטן טקסט"
                                        >
                                            <ZoomOut className="w-5 h-5 text-gray-600" />
                                        </button>
                                        <div className="flex items-center justify-center font-bold text-brand-gold w-12">
                                            {settings.fontSize}%
                                        </div>
                                        <button
                                            onClick={() => setSettings(s => ({ ...s, fontSize: Math.min(150, s.fontSize + 10) }))}
                                            className="flex-1 bg-white shadow-sm py-2 rounded-md hover:bg-gray-50 flex justify-center items-center"
                                            title="הגדל טקסט"
                                        >
                                            <ZoomIn className="w-5 h-5 text-gray-600" />
                                        </button>
                                    </div>
                                </div>

                                {/* Contrast */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <Sun className="w-4 h-4" />
                                        ניגודיות
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                        <button
                                            onClick={() => setSettings(s => ({ ...s, contrast: s.contrast === 'high-contrast' ? 'normal' : 'high-contrast' }))}
                                            className={`py-3 px-2 rounded-lg border text-sm font-medium transition-all ${settings.contrast === 'high-contrast' ? 'bg-black text-yellow-400 border-black ring-2 ring-brand-gold' : 'bg-white text-gray-700 border-gray-200 hover:border-brand-gold'}`}
                                        >
                                            ניגודיות גבוהה
                                        </button>
                                        <button
                                            onClick={() => setSettings(s => ({ ...s, contrast: s.contrast === 'black-white' ? 'normal' : 'black-white' }))}
                                            className={`py-3 px-2 rounded-lg border text-sm font-medium transition-all ${settings.contrast === 'black-white' ? 'bg-gray-100 text-black border-gray-400 ring-2 ring-brand-gold grayscale' : 'bg-white text-gray-700 border-gray-200 hover:border-brand-gold'}`}
                                        >
                                            שחור לבן
                                        </button>
                                    </div>
                                </div>

                                {/* Links & Fonts */}
                                <div className="space-y-2">
                                    <button
                                        onClick={() => setSettings(s => ({ ...s, highlightLinks: !s.highlightLinks }))}
                                        className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${settings.highlightLinks ? 'bg-brand-gold/10 border-brand-gold text-brand-text' : 'bg-white border-gray-200 text-gray-600 hover:border-brand-gold/50'}`}
                                    >
                                        <span className="flex items-center gap-2 text-sm font-bold">
                                            <Link className="w-4 h-4" />
                                            הדגשת קישורים
                                        </span>
                                        <div className={`w-3 h-3 rounded-full ${settings.highlightLinks ? 'bg-green-500' : 'bg-gray-300'}`} />
                                    </button>

                                    <button
                                        onClick={() => setSettings(s => ({ ...s, readableFont: !s.readableFont }))}
                                        className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${settings.readableFont ? 'bg-brand-gold/10 border-brand-gold text-brand-text' : 'bg-white border-gray-200 text-gray-600 hover:border-brand-gold/50'}`}
                                    >
                                        <span className="flex items-center gap-2 text-sm font-bold">
                                            <Type className="w-4 h-4" />
                                            פונט קריא
                                        </span>
                                        <div className={`w-3 h-3 rounded-full ${settings.readableFont ? 'bg-green-500' : 'bg-gray-300'}`} />
                                    </button>
                                </div>

                            </div>

                            {/* Reset Button */}
                            <div className="p-4 bg-gray-50 border-t border-gray-100">
                                <button
                                    onClick={resetSettings}
                                    className="w-full py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-100 hover:text-red-500 transition-colors"
                                >
                                    איפוס הגדרות
                                </button>
                            </div>
                        </Motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AccessibilityWidget;
