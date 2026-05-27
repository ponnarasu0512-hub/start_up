import { useScrollReveal } from '../hooks/useScrollReveal';

export default function YourAgents() {
  useScrollReveal();

  return (
    <section className="relative bg-[#ff4655] py-[120px] overflow-hidden">
      {/* Top diagonal cream separator */}
      <div
        className="absolute top-[-40px] left-[-5%] right-[-5%] h-[80px] bg-[#ece8e1] z-10"
        style={{ transform: 'skewY(2deg)', transformOrigin: 'top right' }}
      />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[500px]">
          {/* Left Column - Agent Characters */}
          <div className="section-reveal relative h-[400px] lg:h-[500px]">
            {/* Agent 3 - Back Left */}
            <div className="absolute left-[-40px] bottom-0 w-[200px] h-[380px] z-[1] opacity-60">
              <img
                src="/images/agent-3.png"
                alt="Agent 3"
                className="w-full h-full object-contain object-bottom"
              />
            </div>

            {/* Agent 2 - Back Right */}
            <div className="absolute left-[80px] bottom-0 w-[220px] h-[400px] z-[2] opacity-75">
              <img
                src="/images/agent-2.png"
                alt="Agent 2"
                className="w-full h-full object-contain object-bottom"
              />
            </div>

            {/* Agent 1 - Front Center */}
            <div className="absolute left-[20px] bottom-0 w-[260px] h-[480px] z-[3]">
              <img
                src="/images/agent-1.png"
                alt="Agent 1"
                className="w-full h-full object-contain object-bottom"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="section-reveal lg:pl-10">
            <h2
              className="font-oswald font-bold text-white uppercase mb-4"
              style={{ fontSize: 'clamp(48px, 7vw, 72px)', letterSpacing: '0.04em', lineHeight: 1 }}
            >
              YOUR
              <br />
              AGENTS
            </h2>

            <h3 className="label-style text-white mb-6">
              CREATIVITY IS YOUR GREATEST WEAPON
            </h3>

            <p className="text-white/85 text-base leading-relaxed max-w-[480px] mb-8">
              More than guns and bullets, you&apos;ll choose an Agent armed with adaptive, swift, 
              and lethal abilities that create opportunities to let your gunplay shine. No two 
              Agents play alike, just as no two highlight reels will look the same.
            </p>

            <a href="#" className="btn-secondary">
              VIEW ALL AGENTS
            </a>
          </div>
        </div>
      </div>

      {/* Bottom diagonal separator into cream section */}
      <div
        className="absolute bottom-0 left-[-5%] right-[-5%] h-[80px] bg-[#ece8e1] z-10"
        style={{ transform: 'skewY(-2deg)', transformOrigin: 'bottom left' }}
      />
    </section>
  );
}
