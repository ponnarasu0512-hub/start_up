import { useScrollReveal } from '../hooks/useScrollReveal';

export default function WeAreValorant() {
  useScrollReveal();

  return (
    <section className="relative bg-[#ece8e1] py-0 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] min-h-[600px]">
        {/* Left Column - Gameplay Image */}
        <div className="section-reveal relative h-[400px] lg:h-auto">
          <img
            src="/images/gameplay-screenshot.jpg"
            alt="Valorant Gameplay"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Column - Content */}
        <div className="section-reveal relative flex flex-col justify-center px-8 lg:px-12 py-16 lg:py-20">
          {/* Character peeking from right edge */}
          <div className="hidden xl:block absolute right-[-120px] top-1/2 -translate-y-1/2 w-[300px] h-[500px] pointer-events-none z-10 opacity-80">
            <img
              src="/images/agent-1.png"
              alt="Agent"
              className="w-full h-full object-contain object-right"
              style={{ filter: 'drop-shadow(-10px 0 20px rgba(0,0,0,0.2))' }}
            />
          </div>

          <h2
            className="font-oswald font-bold text-[#1a1a1a] uppercase mb-4"
            style={{ fontSize: 'clamp(32px, 5vw, 48px)', letterSpacing: '0.02em' }}
          >
            WE ARE VALORANT
          </h2>

          <h3 className="font-oswald font-semibold text-[#ff4655] text-lg uppercase tracking-wider mb-6">
            .DEFY THE LIMITS
          </h3>

          <p className="text-[#1a1a1a] text-base leading-relaxed max-w-[440px] mb-8">
            Blend your style and experience on a global, competitive stage. You have 13 rounds 
            to attack and defend your side using sharp gunplay and tactical abilities. And, with 
            one life per-round, you&apos;ll need to think faster than your opponent if you want to 
            survive. Take on foes across Competitive and Unranked modes as well as Deathmatch 
            and Spike Rush.
          </p>

          <a href="#" className="btn-primary w-fit">
            LEARN THE GAME
          </a>
        </div>
      </div>

      {/* Bottom diagonal separator into red section */}
      <div
        className="absolute bottom-0 left-[-5%] right-[-5%] h-[80px] bg-[#ff4655] z-10"
        style={{ transform: 'skewY(2deg)', transformOrigin: 'bottom right' }}
      />
    </section>
  );
}
