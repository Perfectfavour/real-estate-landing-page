import Button from './Button';

interface PropertyListing {
  id: number;
  title: string;
  image: string;
  alt: string;
  sqft: string;
  location: string;
  beds: number;
  baths: number;
  price: string;
  urgency?: string;
}

const DEVELOPMENTS: PropertyListing[] = [
  {
    id: 1,
    title: 'Modern Urban Apartments',
    image: '/images/project-skyline.webp',
    alt: 'Modern white angular urban apartment building exterior',
    sqft: '3,500 sq. ft.',
    location: 'Downtown City Center',
    beds: 3,
    baths: 2,
    price: '$950,000',
    urgency: 'Only 2 units left',
  },
  {
    id: 2,
    title: 'Contemporary City Living Spaces',
    image: '/images/prop-2.webp',
    alt: 'Contemporary minimalist white multi-story residential building',
    sqft: '3,500 sq. ft.',
    location: 'Downtown City Center',
    beds: 3,
    baths: 2,
    price: '$950,000',
  },
  {
    id: 3,
    title: 'Chic Urban Residences',
    image: '/images/blog-1.webp',
    alt: 'Spacious open-concept living room with panoramic city view',
    sqft: '3,500 sq. ft.',
    location: 'Downtown City Center',
    beds: 3,
    baths: 2,
    price: '$950,000',
  },
  {
    id: 4,
    title: 'Stylish City Apartments',
    image: '/images/prop-4.webp',
    alt: 'Modern dark charcoal and white urban apartment complex',
    sqft: '3,500 sq. ft.',
    location: 'Downtown City Center',
    beds: 3,
    baths: 2,
    price: '$950,000',
  },
  {
    id: 5,
    title: 'Sophisticated Urban Dwellings',
    image: '/images/prop-5.webp',
    alt: 'Classic white clapboard two-story residence with wraparound porch',
    sqft: '3,500 sq. ft.',
    location: 'Downtown City Center',
    beds: 3,
    baths: 2,
    price: '$950,000',
  },
  {
    id: 6,
    title: 'Trendy Metropolitan Homes',
    image: '/images/blog-3.webp',
    alt: 'Luxury modern metropolitan villa with swimming pool',
    sqft: '3,500 sq. ft.',
    location: 'Downtown City Center',
    beds: 3,
    baths: 2,
    price: '$950,000',
  },
];

function SignatureDevelopments() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="developments" className="py-5 my-lg-4">
      <div className="container px-3 px-lg-4">
        <div className="row g-4 align-items-start mb-4 mb-lg-5">
          <div className="col-lg-5">
            <h2 className="section-heading fw-semibold lh-sm text-dark mb-0">
              Explore Our Signature
              <br />
              Developments
            </h2>
          </div>

          <div className="col-lg-7">
            <p className="text-secondary small lh-base mb-3" style={{ maxWidth: '38rem' }}>
              At Havenly, we believe that every project tells a story. Below is a selection of
              our signature developments that embody our commitment to innovation, quality, and
              sustainability.
            </p>
            <Button onClick={() => scrollToSection('projects')}>
              <span>Explore more Property</span>
              <i className="bi bi-arrow-right"></i>
            </Button>
          </div>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {DEVELOPMENTS.map((item) => (
            <div key={item.id} className="col">
              <article className="h-100 d-flex flex-column">
                <div className="position-relative rounded-3 overflow-hidden mb-3">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-100 object-fit-cover d-block"
                    style={{ height: '250px' }}
                  />
                  <span className="position-absolute top-0 start-0 m-3 bg-white text-dark rounded-2 px-2 py-1 small fw-medium shadow-sm">
                    {item.sqft}
                  </span>
                </div>

                <div className="d-flex flex-column flex-grow-1 justify-content-between">
                  <div>
                    {item.urgency && (
                      <span
                        className="d-inline-flex align-items-center gap-1 rounded-pill px-2 py-1 fw-medium mb-2"
                        style={{
                          backgroundColor: '#FEE2E2',
                          color: '#B91C1C',
                          fontSize: '0.75rem',
                        }}
                      >
                        <i className="bi bi-fire"></i>
                        <span>{item.urgency}</span>
                      </span>
                    )}

                    <h3 className="h5 fw-semibold text-dark mb-2">{item.title}</h3>

                    <div
                      className="d-flex flex-wrap align-items-center gap-3 text-secondary mb-3"
                      style={{ fontSize: '0.8rem' }}
                    >
                      <span className="d-inline-flex align-items-center gap-1">
                        <i className="bi bi-geo-alt"></i>
                        <span>{item.location}</span>
                      </span>
                      <span className="d-inline-flex align-items-center gap-1">
                        <i className="bi bi-door-closed"></i>
                        <span>{item.beds} Bed</span>
                      </span>
                      <span className="d-inline-flex align-items-center gap-1">
                        <i className="bi bi-droplet"></i>
                        <span>{item.baths} Bath</span>
                      </span>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center pt-1">
                    <span className="fs-6 fw-semibold text-dark">{item.price}</span>
                    <Button
                      className="btn btn-outline-warning btn-sm"
                      onClick={() => scrollToSection('contact')}
                    >
                      <span>Book a Call</span>
                      <i className="bi bi-arrow-right"></i>
                    </Button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SignatureDevelopments;
