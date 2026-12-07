import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import AccessibilityModal from './AccessibilityModal';
import PrivacyModal from './PrivacyModal';
import AccessibilityWidget from './AccessibilityWidget';

const Layout = ({ children }) => {
    const [isAccessibilityModalOpen, setIsAccessibilityModalOpen] = useState(false);
    const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

    return (
        <div className="min-h-screen flex flex-col font-sans w-full max-w-[100vw] overflow-x-hidden relative">
            <AccessibilityWidget />
            <Header />
            <main className="flex-grow">
                {children}
            </main>
            <WhatsAppButton />
            <Footer
                onOpenAccessibility={() => setIsAccessibilityModalOpen(true)}
                onOpenPrivacy={() => setIsPrivacyOpen(true)}
            />
            <AccessibilityModal
                isOpen={isAccessibilityModalOpen}
                onClose={() => setIsAccessibilityModalOpen(false)}
            />
            <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
        </div>
    );
};

export default Layout;
