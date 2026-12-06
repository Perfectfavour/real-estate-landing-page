import { useRef, useState } from 'react';

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  image: string;
  alt: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Emily R.',
    role: 'Home Buyer',
    quote:
      "Working with Havenly's Real Estate Consulting team was an absolute pleasure! They guided us through the entire buying process, providing invaluable insights and ensuring we found our dream home. Their expertise and commitment to our needs made all the difference!",
    image: '/images/testimonial-emily.webp',
    alt: 'Emily R., satisfied home buyer portrait',
  },
  {
    name: 'Marcus T.',
    role: 'Property Investor',
    quote:
      'Havenly helped us identify high-yield residential developments ahead of the market curve. Their financial transparency and construction quality exceeded every benchmark we set for our portfolio.',
    image: '/images/prop-2.webp',
    alt: 'Contemporary city living investment property',
  },
  {
    name: 'Sophia L.',
    role: 'Urban Homeowner',
    quote:
      'From initial consultation to handover day, every milestone was delivered on schedule. The natural light, acoustic insulation, and neighborhood amenities make coming home effortless.',
    image: '/images/blog-1.webp',
    alt: 'Bright modern apartment living room interior',
  },
  {
    name: 'Daniel K.',
    role: 'Commercial Partner',
    quote:
      'Partnering with Havenly on our mixed-use workspace transformed how our team collaborates. Their architectural precision and sustainable design standards set them apart.',
    image: '/images/prop-4.webp',
    alt: 'Modern city apartment and commercial facade',
  },
];

const AVATARS = [
  '/images/avatar-1.webp',
  '/images/avatar-2.webp',
  '/images/avatar-3.webp',
  '/images/avatar-4.webp',
];

function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const goToSlide = (idx: number) => {
    setActiveIndex(idx);
    const track = trackRef.current;
    if (track && track.scrollWidth > track.clientWidth + 2) {
      track.scrollTo({
        left: idx * track.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0 || track.scrollWidth <= track.clientWidth + 2) {
      return;
    }
    const nextIdx = Math.round(track.scrollLeft / track.clientWidth);
    if (nextIdx >= 0 && nextIdx < TESTIMONIALS.length && nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  };

  const goPrev = () => {
    goToSlide(activeIndex === 0 ? TESTIMONIALS.length - 1 : activeIndex - 1);
  };

  const goNext = () => {
    goToSlide(activeIndex === TESTIMONIALS.length - 1 ? 0 : activeIndex + 1);
  };

  return (
    <section className="py-5 my-lg-4">
      <div className="container px-3 px-lg-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 mb-lg-5">
          <h2 className="section-heading fw-semibold text-dark mb-0">What Our Client Say</h2>

          <div className="d-flex align-items-center gap-3">
            <div className="d-flex align-items-center">
              {AVATARS.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="rounded-circle object-fit-cover border border-2 border-white shadow-sm"
                  style={{
                    width: '36px',
                    height: '36px',
                    marginLeft: idx === 0 ? '0' : '-10px',
                  }}
                />
              ))}
            </div>
            <p className="text-secondary small mb-0">Trusted by 100k Users around the world!</p>
          </div>
        </div>

        <div
          id="clientTestimonialsCarousel"
          className="carousel slide"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="carousel-inner testimonial-carousel-inner"
          >
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={item.name}
                className={`carousel-item testimonial-carousel-item ${idx === activeIndex ? 'active' : ''}`}
              >
                <div className="row g-4 align-items-stretch">
                  <div className="col-md-4 col-lg-3">
                    <div className="rounded-3 overflow-hidden h-100 testimonial-portrait-wrap">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-100 h-100 object-fit-cover d-block testimonial-portrait-img"
                      />
                    </div>
                  </div>

                  <div className="col-md-8 col-lg-9">
                    <div className="bg-light rounded-3 p-4 p-lg-5 h-100 d-flex flex-column justify-content-between">
                      <div>
                        <div
                          className="fs-3 fw-bold lh-1 mb-3"
                          style={{ color: 'var(--havenly-gold-text)' }}
                          aria-hidden="true"
                        >
                          &ldquo;
                        </div>
                        <blockquote className="testimonial-quote fw-medium lh-base text-dark mb-4">
                          {item.quote}&rdquo;
                        </blockquote>
                      </div>

                      <div>
                        <div className="fw-semibold text-dark">{item.name}</div>
                        <div className="text-secondary small">{item.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-center justify-content-md-end align-items-center gap-4 mt-4">
            <div className="d-flex align-items-center gap-2" role="tablist" aria-label="Slide selector">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Show testimonial ${idx + 1}: ${item.name}`}
                  aria-selected={idx === activeIndex}
                  role="tab"
                  className="btn p-0 border-0 bg-transparent d-inline-flex align-items-center justify-content-center"
                  style={{ width: '28px', height: '44px' }}
                >
                  <span
                    className="d-block rounded-pill"
                    style={{
                      width: '24px',
                      height: '3px',
                      backgroundColor:
                        idx === activeIndex ? 'var(--havenly-gold)' : '#D1D5DB',
                    }}
                  />
                </button>
              ))}
            </div>

            <div className="d-none d-md-flex align-items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous testimonial"
                className="btn btn-light border rounded-circle d-inline-flex align-items-center justify-content-center"
                style={{ width: '44px', height: '44px' }}
              >
                <i className="bi bi-chevron-left"></i>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial"
                className="btn btn-warning rounded-circle p-0"
                style={{ width: '44px', height: '44px' }}
              >
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsCarousel;
