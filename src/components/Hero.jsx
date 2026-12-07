import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { FadeIn } from './Reveal';
import heroVideo from '../assets/media/hero.mp4';
import heroPoster from '../assets/media/hero-poster.webp';
import heroEnd from '../assets/media/hero-end.webp';
import heroMobileVideo from '../assets/media/hero-mobile.mp4';
import heroMobilePoster from '../assets/media/hero-mobile-poster.webp';
import heroMobileEnd from '../assets/media/hero-mobile-end.webp';

const MOBILE_QUERY = '(max-width: 767px)';
const MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const useMediaQuery = (query) => {
    const [matches, setMatches] = useState(
        () => typeof window !== 'undefined' && window.matchMedia(query).matches
    );

    useEffect(() => {
        const mq = window.matchMedia(query);
        const onChange = (e) => setMatches(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, [query]);

    return matches;
};

const Hero = () => {
    const videoRef = useRef(null);
    const reducedMotion = useMediaQuery(MOTION_QUERY);
    const isMobile = useMediaQuery(MOBILE_QUERY);
    const media = isMobile
        ? { video: heroMobileVideo, poster: heroMobilePoster, end: heroMobileEnd }
        : { video: heroVideo, poster: heroPoster, end: heroEnd };

    useEffect(() => {
        const v = videoRef.current;
        if (!v || reducedMotion) return;
        v.play().catch(() => {});
    }, [reducedMotion, media.video]);

    return (
        <section className="relative min-h-[90vh] flex items-start justify-center pt-20 md:pt-32 overflow-hidden">

            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0 bg-slate-900">
                {reducedMotion ? (
                    <img
                        src={media.end}
                        alt="שראל חלפון - מארגן דיירים | התחדשות עירונית"
                        fetchPriority="high"
                        className="w-full h-full object-cover object-center"
                    />
                ) : (
                    <video
                        ref={videoRef}
                        key={media.video}
                        src={media.video}
                        poster={media.poster}
                        autoPlay
                        muted
                        playsInline
                        preload="auto"
                        aria-label="שראל חלפון - מארגן דיירים | התחדשות עירונית"
                        className="w-full h-full object-cover object-center"
                    />
                )}
                {/* Darker Overlay for better text readability */}
                <div className="absolute inset-0 bg-slate-900/25" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/10 to-slate-900/55" />
            </div>

            <div className="container mx-auto px-6 z-10 relative text-center max-w-5xl [text-shadow:0_2px_4px_rgba(0,0,0,0.9),0_4px_24px_rgba(0,0,0,0.85)]">
                <div className="space-y-6 md:space-y-8">
                    <FadeIn delay={0.2} direction="up" fullWidth>
                        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-white drop-shadow-xl">
                            המארגן שלכם <br />
                            <span className="text-brand-gold bg-clip-text">בפינוי בינוי</span>
                        </h1>
                    </FadeIn>

                    <FadeIn delay={0.4} direction="up" fullWidth>
                        <div className="pt-8 flex justify-center">
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-3 bg-brand-gold text-white font-bold text-xl px-10 py-5 rounded-full shadow-[0_0_30px_rgba(193,155,108,0.4)] hover:shadow-[0_0_40px_rgba(193,155,108,0.6)] hover:bg-brand-goldHover transition-all transform hover:-translate-y-1 backdrop-blur-sm border border-white/20"
                            >
                                לקביעת פגישת היכרות ללא התחייבות
                                <ChevronLeft className="w-6 h-6" />
                            </a>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
};

export default Hero;
