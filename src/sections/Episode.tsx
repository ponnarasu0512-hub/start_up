import { useScrollReveal } from '../hooks/useScrollReveal';
import { Crosshair, ArrowRight } from 'lucide-react';

const abilityIcons = [
  { id: 1, name: 'Ability 1' },
  { id: 2, name: 'Ability 2' },
  { id: 3, name: 'Ability 3' },
  { id: 4, name: 'Ultimate' },
];

export default function Episode() {
  useScrollReveal();

  return (
    <section
      className="relative min-h-[80vh] overflow-hidden bg-[#0f1923] py-[120px]"
      style={{
        background: 'radial-gradient(ellipse at 30% 50%, rgba(107,78,230,0.25) 0%, #0f1923 60%)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Character Image - Left */}
          <div className="section-reveal relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[600px]">
              <img
                src="/images/episode-agent.jpg"
                alt="ISO - Duelist Agent"
                className="w-full h-full object-contain object-center"
              />
              {/* Purple glow effect behind character */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(107,78,230,0.3) 0%, transparent 70%)',
                }}
              />
            </div>
          </div>

          {/* Content - Right */}
          <div className="section-reveal order-1 lg:order-2 lg:pl-10">
            {/* Episode Label */}
            <p className="label-style text-[#8b949e] mb-2">
              EPISODE_07 // ACT III // YR 3
            </p>

            {/* Title */}
            <h2
              className="font-oswald font-bold text-[#ff4655] uppercase mb-8"
              style={{ fontSize: 'clamp(48px, 7vw, 80px)', letterSpacing: '0.04em', lineHeight: 1 }}
            >
              EVOLUTION
            </h2>

            {/* Agent Name */}
            <div className="flex items-center gap-2 mb-2">
              <Crosshair className="w-5 h-5 text-white/60" />
              <h3 className="font-oswald font-semibold text-white text-3xl uppercase tracking-wide">
                ISO
              </h3>
            </div>

            {/* Role */}
            <p className="label-style text-white/80 mb-6 flex items-center gap-2">
              <Crosshair className="w-3 h-3" />
              DUELIST
            </p>

            {/* Description */}
            <p className="text-[#8b949e] text-base leading-relaxed mb-8 max-w-[480px]">
              Chinese fixer for hire, Iso falls into a flow state to dismantle the opposition. 
              Reconfiguring ambient energy into bulletproof protection, he advances with focus 
              towards his next duel to the death.
            </p>

            {/* Ability Icons */}
            <div className="flex items-center gap-4 mb-8">
              {abilityIcons.map((ability) => (
                <div
                  key={ability.id}
                  className="w-10 h-10 border border-white/30 rounded-sm flex items-center justify-center hover:border-[#ff4655] transition-colors cursor-pointer"
                  title={ability.name}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-white/70"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a href="#" className="btn-primary inline-flex items-center gap-2">
              ACT SUMMARY
              <ArrowRight className="w-4 h-4" />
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
