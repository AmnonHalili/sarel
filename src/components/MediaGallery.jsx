import React from 'react';
import { Play } from 'lucide-react';
import { FadeIn, Reveal } from './Reveal';

// Import media
import newImage1 from '../assets/media/tenant-meeting-1.webp';
import newImage2 from '../assets/media/tenant-meeting-2.webp';
import conferenceStage from '../assets/media/conference-stage.webp';
import conference2 from '../assets/media/field-meeting.webp';
import conference3 from '../assets/media/field-tour.webp';
import conference4 from '../assets/media/field-activity.webp';

const MediaGallery = () => {
    return (
        <section id="gallery" className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <Reveal>
                        <h2 className="text-3xl md:text-5xl font-bold text-brand-text text-center mb-6">
                            שראל חלפון <span className="text-brand-gold">בשטח</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto text-center">
                            רגעים מתוך כנסים, מפגשי דיירים ועשייה יומיומית.
                        </p>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                    {/* New Images Section replacing Video */}
                    <div className="grid grid-cols-1 gap-4 h-full">
                        <FadeIn delay={0.1} direction="right" className="h-72 md:h-auto">
                            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-full">
                                <img
                                    src={conferenceStage}
                                    alt="שראל חלפון מרצה על הבמה בכנס התחדשות עירונית"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover object-[60%_45%] hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.2} direction="right" className="h-48 md:h-auto">
                            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-full">
                                <img
                                    src={newImage1}
                                    alt="מפגש דיירים 1"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.4} direction="right" className="h-48 md:h-auto">
                            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-full">
                                <img
                                    src={newImage2}
                                    alt="מפגש דיירים 2"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </FadeIn>
                    </div>

                    {/* Images Grid */}
                    <div className="grid grid-cols-1 gap-4 h-full">
                        <FadeIn delay={0.3} direction="up" className="h-32 md:h-auto">
                            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-full">
                                <img
                                    src={conference2}
                                    alt="מפגש הסברה"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.5} direction="up" className="h-32 md:h-auto">
                            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-full">
                                <img
                                    src={conference3}
                                    alt="סיור בשטח"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.7} direction="up" className="h-32 md:h-auto">
                            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-full">
                                <img
                                    src={conference4}
                                    alt="פעילות בשטח"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MediaGallery;
