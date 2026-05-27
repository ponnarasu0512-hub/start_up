import { useHeroAnimation } from '../hooks/useScrollReveal';

export default function Hero() {
  useHeroAnimation();

  return (
    <section
      className="relative w-full min-h-[100dvh] overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center, #1a2a3a 0%, #0f1923 70%)',
      }}
    >
      {/* Character Image - Right Side */}
      <div className="hero-character absolute right-[-10%] top-0 w-[70%] md:w-[60%] h-full z-[1]">
        <img
          src="/images/hero-character.jpg"
          alt="Valorant Agent"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient overlay on character for text readability */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, #0f1923 0%, transparent 40%, transparent 100%)',
          }}
        />
      </div>

      {/* Content Block - Left Side */}
      <div className="relative z-10 flex items-center min-h-[100dvh] px-6 lg:px-10 max-w-[1440px] mx-auto">
        <div className="max-w-[600px] pt-[72px]">
          {/* Riot Games Logo */}
          <div className="hero-subtitle flex items-center gap-2 mb-6">
            <svg
              width="32"
              height="32"
              viewBox="0 0 28 28"
              fill="none"
              className="text-white"
            >
              <path d="M4 4L14 14L4 24V4Z" fill="currentColor" />
              <path d="M24 4L14 14L24 24V4Z" fill="currentColor" opacity="0.6" />
            </svg>
            <span className="text-white font-oswald font-bold text-base tracking-wider">
              RIOT GAMES
            </span>
          </div>

          {/* Subtitle */}
          <p className="hero-subtitle label-style text-white/80 mb-4">
            5v5 character based tactical shooter game
          </p>

          {/* Title */}
          <h1
            className="hero-title font-oswald font-bold text-white uppercase mb-8"
            style={{
              fontSize: 'clamp(48px, 10vw, 100px)',
              letterSpacing: '0.04em',
              textShadow: '0 4px 30px rgba(0,0,0,0.5)',
              lineHeight: 1.1,
            }}
          >
            VALORANT
          </h1>

          {/* CTA */}
          <a href="#" className="hero-cta btn-primary inline-block">
            PLAY FOR FREE
          </a>
        </div>
      </div>

      {/* Bottom Diagonal Separator */}
      <div
        className="absolute bottom-0 left-[-5%] right-[-5%] h-[80px] bg-[#ece8e1] z-20"
        style={{ transform: 'skewY(-2deg)', transformOrigin: 'bottom left' }}
      />
    </section>
  );
}
