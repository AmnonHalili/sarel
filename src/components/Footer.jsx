import React from 'react';

const Footer = ({ onOpenAccessibility, onOpenPrivacy }) => {
    return (
        <footer className="bg-slate-900 border-t border-white/10 py-8 mt-auto" dir="rtl">
            <div className="container mx-auto px-4 text-center space-y-3">
                <p className="text-gray-300 text-sm">
                    © {new Date().getFullYear()} כל הזכויות שמורות לשראל חלפון - מארגן דיירים בפינוי בינוי
                </p>
                <div className="flex justify-center gap-5 text-xs text-gray-400">
                    <button onClick={onOpenAccessibility} className="hover:text-brand-gold transition-colors underline underline-offset-4">
                        הצהרת נגישות
                    </button>
                    <button onClick={onOpenPrivacy} className="hover:text-brand-gold transition-colors underline underline-offset-4">
                        מדיניות פרטיות
                    </button>
                </div>
                <p className="text-xs text-gray-500" dir="ltr">Created By Amnon Halili</p>
            </div>
        </footer>
    );
};

export default Footer;
