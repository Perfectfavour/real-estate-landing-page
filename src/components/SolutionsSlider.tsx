import { useRef } from 'react';

interface SolutionItem {
  title: string;
  image: string;
  alt: string;
  href: string;
}

const SOLUTIONS: SolutionItem[] = [
  {
    title: 'Real Estate Consulting',
    image: '/images/service-consulting.webp',
    alt: 'Bright modern living room showcasing residential consulting',
    href: '#contact',
  },
  {
    title: 'Credit Intermediation',
    image: '/images/service-credit.webp',
    alt: 'House model and architectural blueprint with magnifying glass',
    href: '#contact',
  },
  {
    title: 'Construction and Renovation',
    image: '/images/service-construction.webp',
    alt: 'Tower cranes over modern multi-story construction site',
    href: '#contact',
  },
  {
    title: 'Real Estate Management',
    image: '/images/blog-2.webp',
    alt: 'Modern glass high-rise commercial towers',
    href: '#contact',
  },
];

function SolutionsSlider() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const container = trackRef.current;
    if (!container) return;
    const step = 380;
    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="services" className="solutions-section position-relative">
      <div className="container position-relative z-1 px-3 px-lg-4">
        <div className="solutions-header d-flex justify-content-between align-items-end gap-3">
          <h2 className="section-heading fw-semibold lh-sm text-dark mb-0">
            Expert Solutions for
            <br />
            Real Estate Needs
          </h2>

          <div className="d-none d-md-flex align-items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Previous solution card"
              className="btn btn-light border rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{ width: '44px', height: '44px' }}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Next solution card"
              className="btn btn-warning rounded-circle p-0"
              style={{ width: '44px', height: '44px' }}
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="solutions-track d-flex align-items-stretch overflow-x-auto pb-4"
          role="region"
          aria-label="Real estate solution cards"
        >
          {SOLUTIONS.map((item) => (
            <article
              key={item.title}
              className="solution-card card border-0 rounded-3 overflow-hidden flex-shrink-0 bg-white d-flex flex-column"
            >
              <div className="card-body p-4 d-flex flex-column justify-content-start">
                <h3 className="h4 fw-medium lh-sm text-dark mb-2">{item.title}</h3>
                <a
                  href={item.href}
                  className="d-inline-flex align-items-center gap-2 text-decoration-none fw-medium small"
                  style={{ color: 'var(--havenly-gold-text)' }}
                >
                  <span>Learn More</span>
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>

              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="w-100 object-fit-cover flex-shrink-0"
                style={{ height: '220px' }}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SolutionsSlider;
