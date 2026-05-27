import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRight } from 'lucide-react';

const articles = [
  {
    image: '/images/article-1.jpg',
    title: 'COMMUNITY ROUNDUP: OCTOBER 2023',
    date: '10/31/23',
  },
  {
    image: '/images/article-2.jpg',
    title: 'COMMUNITY ROUNDUP: OCTOBER 2023',
    date: '10/31/23',
  },
  {
    image: '/images/article-3.jpg',
    title: 'COMMUNITY ROUNDUP: OCTOBER 2023',
    date: '10/31/23',
  },
];

export default function LatestArticles() {
  useScrollReveal();

  return (
    <section className="relative bg-[#ece8e1] pt-[100px] pb-[100px]">
      {/* Top red diagonal accent */}
      <div
        className="absolute top-[-40px] left-[-5%] right-[-5%] h-[80px] bg-[#ff4655] z-10"
        style={{ transform: 'skewY(-2deg)', transformOrigin: 'top left' }}
      />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="section-reveal flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-4">
          <h2
            className="font-oswald font-bold text-[#1a1a1a] uppercase"
            style={{ fontSize: 'clamp(32px, 5vw, 48px)', letterSpacing: '0.02em' }}
          >
            LATEST ARTICLES
          </h2>
          <a
            href="#"
            className="label-style text-[#ff4655] hover:text-[#e03e4c] transition-colors flex items-center gap-1"
          >
            GO TO ARTICLE PAGE
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <a
              key={index}
              href="#"
              className="section-reveal group block"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="overflow-hidden aspect-[16/10]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="font-oswald font-semibold text-[#1a1a1a] text-lg mt-4 uppercase tracking-wide">
                {article.title}
              </h3>
              <p className="label-style text-[#8b949e] mt-2">{article.date}</p>
            </a>
          ))}
        </div>
      </div>

      {/* Bottom diagonal separator into dark section */}
      <div
        className="absolute bottom-0 left-[-5%] right-[-5%] h-[80px] bg-[#0f1923] z-10"
        style={{ transform: 'skewY(2deg)', transformOrigin: 'bottom right' }}
      />
    </section>
  );
}
