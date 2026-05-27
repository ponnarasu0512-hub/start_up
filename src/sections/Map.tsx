import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Map() {
  useScrollReveal();

  return (
    <section className="relative bg-[#ece8e1] py-[100px] overflow-hidden">
      {/* Top diagonal red separator */}
      <div
        className="absolute top-[-40px] left-[-5%] right-[-5%] h-[80px] bg-[#ff4655] z-10"
        style={{ transform: 'skewY(-2deg)', transformOrigin: 'top left' }}
      />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-12 items-center min-h-[400px]">
          {/* Left Column - Text Content */}
          <div className="section-reveal">
            <h2
              className="font-oswald font-bold text-[#1a1a1a] uppercase mb-4"
              style={{ fontSize: 'clamp(40px, 6vw, 56px)', letterSpacing: '0.02em' }}
            >
              MAP
            </h2>

            <h3 className="font-oswald font-semibold text-[#1a1a1a] text-base uppercase tracking-wider mb-6">
              FIGHT IN ALL PARTS OF THE WORLD
            </h3>

            <p className="text-[#1a1a1a] text-base leading-relaxed max-w-[400px] mb-8">
              Each map is a playground to showcase your creative thinking. Purpose-built for 
              team strategies, spectacular plays, and clutch moments. Make the play others will 
              imitate for years to come.
            </p>

            <a href="#" className="btn-primary">
              VIEW ALL MAPS
            </a>
          </div>

          {/* Right Column - Map Image */}
          <div className="section-reveal relative">
            <div className="overflow-hidden aspect-[3/2]">
              <img
                src="/images/map-environment.jpg"
                alt="Valorant Map"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom diagonal separator into footer */}
      <div
        className="absolute bottom-0 left-[-5%] right-[-5%] h-[80px] bg-[#0f1923] z-10"
        style={{ transform: 'skewY(2deg)', transformOrigin: 'bottom right' }}
      />
    </section>
  );
}
