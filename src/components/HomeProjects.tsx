import Button from './Button';

function HomeProjects() {
  return (
    <section id="projects" className="py-5 my-lg-4">
      <div className="container px-3 px-lg-4">
        <div className="row g-4 align-items-start mb-4 mb-lg-5">
          <div className="col-md-5">
            <h2 className="section-heading fw-semibold lh-sm text-dark mb-0">
              Our Amazing
              <br />
              Home Projects
            </h2>
          </div>

          <div className="col-md-7">
            <p className="text-secondary small lh-base mb-3" style={{ maxWidth: '34rem' }}>
              Transforming homes, transforming lives: Havenly Real Estate&apos;s amazing home
              projects
            </p>
            <Button>
              <span>Explore more Property</span>
              <i className="bi bi-arrow-right"></i>
            </Button>
          </div>
        </div>

        <div className="row g-4 g-lg-5 align-items-start">
          <div className="col-md-6 d-flex flex-column gap-5">
            <article>
              <div className="rounded-3 overflow-hidden mb-3">
                <img
                  src="/images/project-skyline.webp"
                  alt="Skyline Luxury Condominiums geometric white exterior"
                  loading="lazy"
                  decoding="async"
                  className="w-100 object-fit-cover d-block project-img-skyline"
                />
              </div>
              <h3 className="h4 fw-semibold text-dark mb-2">Skyline Luxury Condominiums</h3>
              <p className="text-secondary small lh-base mb-2">
                The Skyline Luxury Condominiums redefine urban living with their modern design,
                spacious layouts, and stunning city views. This project features state-of...
              </p>
              <a
                href="#contact"
                className="d-inline-flex align-items-center gap-2 text-decoration-none fw-medium small"
                style={{ color: 'var(--havenly-gold-text)' }}
              >
                <span>See Details</span>
                <i className="bi bi-arrow-right"></i>
              </a>
            </article>

            <article>
              <div className="rounded-3 overflow-hidden mb-3">
                <img
                  src="/images/project-tech-hub.webp"
                  alt="Tech Hub Office Space illuminated against night sky"
                  loading="lazy"
                  decoding="async"
                  className="w-100 object-fit-cover d-block project-img-tech"
                />
              </div>
              <h3 className="h4 fw-semibold text-dark mb-2">Tech Hub Office Space</h3>
              <p className="text-secondary small lh-base mb-2">
                The Tech Hub Office Space project offers innovative workspaces designed for
                collaboration and creativity. With flexible layouts and modern amenities, this
                sp...
              </p>
              <a
                href="#contact"
                className="d-inline-flex align-items-center gap-2 text-decoration-none fw-medium small"
                style={{ color: 'var(--havenly-gold-text)' }}
              >
                <span>See Details</span>
                <i className="bi bi-arrow-right"></i>
              </a>
            </article>
          </div>

          <div className="col-md-6 mt-md-5 pt-md-5">
            <article className="mt-md-5">
              <div className="rounded-3 overflow-hidden mb-3">
                <img
                  src="/images/project-green-valley.webp"
                  alt="Green Valley Eco Homes curved white architectural facade"
                  loading="lazy"
                  decoding="async"
                  className="w-100 object-fit-cover d-block project-img-green"
                />
              </div>
              <h3 className="h4 fw-semibold text-dark mb-2">Green Valley Eco Homes</h3>
              <p className="text-secondary small lh-base mb-2">
                Nestled in the serene countryside, the Green Valley Eco Homes project focuses on
                sustainability and community living. Each home is designed with energy effi...
              </p>
              <a
                href="#contact"
                className="d-inline-flex align-items-center gap-2 text-decoration-none fw-medium small"
                style={{ color: 'var(--havenly-gold-text)' }}
              >
                <span>See Details</span>
                <i className="bi bi-arrow-right"></i>
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeProjects;
