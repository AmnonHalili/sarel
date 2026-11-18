import React, { useState } from 'react';
import { Send, Phone, Mail, MapPin, CheckCircle2, MessageCircle } from 'lucide-react';
import { FadeIn, Reveal } from './Reveal';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrorMessage('');

        // Basic validation
        if (!formData.name.trim() || !formData.phone.trim()) {
            setErrorMessage('נא למלא שם ומספר טלפון תקינים');
            return;
        }

        const phoneNumber = '972505728489';
        const text = `שלום שראל חלפון, אני פונה אליך מהאתר.%0A%0Aשם: ${encodeURIComponent(formData.name)}%0Aטלפון: ${encodeURIComponent(formData.phone)}%0Aכתובת הפרויקט: ${encodeURIComponent(formData.address || 'לא צוינה')}%0A%0Aאשמח לפרטים נוספים.`;

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
        setLastWhatsappUrl(whatsappUrl);
        setSubmitted(true);

        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
        if (errorMessage) setErrorMessage('');
    };

    return (
        <section id="contact" className="py-24 bg-gradient-to-b from-white to-gray-50 border-t border-gray-100">
            <div className="container mx-auto px-4 max-w-5xl">

                <div className="text-center mb-16">
                    <Reveal width="100%">
                        <h2 className="text-4xl md:text-5xl font-bold text-brand-text mb-4">
                            בואו נהפוך את הבניין שלכם <span className="text-brand-gold">לנכס חדש</span>
                        </h2>
                        <p className="text-xl text-gray-600">
                            השאירו פרטים ונחזור אליכם לשיחת ייעוץ ראשונית ללא התחייבות.
                        </p>
                    </Reveal>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Contact Form */}
                    <FadeIn direction="right" fullWidth>
                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl">
                            {submitted ? (
                                <div className="text-center py-8 space-y-5">
                                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                                        <CheckCircle2 size={36} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-brand-text">הפרטים נשלחו בהצלחה!</h3>
                                    <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
                                        השיחה מול שראל חלפון נפתחת בוואטסאפ. אם היא לא נפתחה אוטומטית, לחצו על הכפתור למטה:
                                    </p>
                                    <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                                        <a
                                            href={lastWhatsappUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 px-6 rounded-xl hover:bg-[#20b858] transition-all shadow-md"
                                        >
                                            <MessageCircle size={20} />
                                            מעבר לוואטסאפ
                                        </a>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSubmitted(false);
                                                setFormData({ name: '', phone: '', address: '' });
                                            }}
                                            className="text-gray-500 hover:text-brand-text py-3 px-4 text-sm font-medium transition-colors"
                                        >
                                            שליחת פנייה נוספת
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form className="space-y-6" onSubmit={handleSubmit}>
                                    {errorMessage && (
                                        <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-xl text-center font-medium">
                                            {errorMessage}
                                        </div>
                                    )}
                                    <div>
                                        <label className="block text-gray-600 text-sm font-bold mb-2" htmlFor="name">שם מלא</label>
                                        <input
                                            id="name"
                                            type="text"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-brand-text focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors"
                                            placeholder="ישראל ישראלי"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-gray-600 text-sm font-bold mb-2" htmlFor="phone">טלפון</label>
                                        <input
                                            id="phone"
                                            type="tel"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-brand-text focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors"
                                            placeholder="050-0000000"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-gray-600 text-sm font-bold mb-2" htmlFor="address">כתובת הפרויקט (אופציונלי)</label>
                                        <input
                                            id="address"
                                            type="text"
                                            value={formData.address}
                                            onChange={handleChange}
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-brand-text focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors"
                                            placeholder="רחוב ומספר"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-brand-gold text-white font-bold text-lg py-4 rounded-xl hover:bg-brand-goldHover transition-all flex items-center justify-center gap-2 group shadow-md"
                                    >
                                        שליחת פרטים לוואטסאפ
                                        <Send className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                                    </button>
                                </form>
                            )}
                        </div>
                    </FadeIn>

                    {/* Contact Info */}
                    <div className="space-y-8 py-8">
                        <FadeIn delay={0.2} direction="left" fullWidth>
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 bg-white border border-gray-100 rounded-full flex items-center justify-center text-brand-gold shrink-0 shadow-sm">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-brand-text mb-1">טלפון ישיר</h3>
                                    <a
                                        href="tel:0505728489"
                                        className="text-gray-700 hover:text-brand-gold text-lg dir-ltr text-right block font-semibold transition-colors"
                                    >
                                        050-572-8489
                                    </a>
                                    <p className="text-sm text-gray-500 mt-1">זמין גם בוואטסאפ ובשיחה ישירה</p>
                                </div>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.3} direction="left" fullWidth>
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 bg-white border border-gray-100 rounded-full flex items-center justify-center text-brand-gold shrink-0 shadow-sm">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-brand-text mb-1">אימייל</h3>
                                    <a
                                        href="mailto:H0505728489@gmail.com"
                                        className="text-gray-700 hover:text-brand-gold text-lg block font-medium transition-colors"
                                    >
                                        H0505728489@gmail.com
                                    </a>
                                </div>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.4} direction="left" fullWidth>
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 bg-white border border-gray-100 rounded-full flex items-center justify-center text-brand-gold shrink-0 shadow-sm">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-brand-text mb-1">אזורי פעילות</h3>
                                    <p className="text-gray-600 text-lg font-medium">אשקלון והסביבה</p>
                                </div>
                            </div>
                        </FadeIn>

                        {/* Trust Quote */}
                        <FadeIn delay={0.5} direction="left" fullWidth>
                            <div className="mt-12 p-6 border-r-4 border-brand-gold bg-white rounded-r-none rounded-l-2xl shadow-sm border border-gray-100">
                                <p className="text-gray-600 italic">
                                    "בשבילי פינוי בינוי הוא לא רק עסקת נדל"ן, אלא הזדמנות לשפר את איכות החיים של משפחות רבות."
                                </p>
                                <span className="block mt-2 text-brand-gold font-bold text-sm">- שראל חלפון</span>
                            </div>
                        </FadeIn>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
