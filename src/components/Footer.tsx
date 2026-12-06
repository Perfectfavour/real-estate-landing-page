function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-4">
      <div className="container px-3 px-lg-4 pt-lg-3">
        <div className="row g-5 justify-content-between mb-5">
          <div className="col-md-7">
            <a
              className="d-inline-flex align-items-center gap-2 fw-semibold text-white text-decoration-none fs-5"
              href="#"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M3 20L9.5 4H14.5L21 20H17.5L15.8 15.5H8.2L6.5 20H3ZM9.4 12.5H14.6L12 5.8L9.4 12.5Z"
                  fill="#D7AE58"
                />
              </svg>
              <span>Havenly</span>
            </a>

            <p className="footer-tagline fw-normal lh-sm text-white mt-4 mb-4">
              We are a real estate Developer
              <br />
              based in United Kingdom
            </p>

            <div className="row g-4 pt-2">
              <div className="col-sm-4 col-lg-auto">
                <div className="small mb-1" style={{ color: '#A1A1AA' }}>
                  General Enquiries
                </div>
                <a
                  href="mailto:info@example.com"
                  className="text-white text-decoration-none small"
                >
                  info@example.com
                </a>
              </div>

              <div className="col-sm-4 col-lg-auto">
                <div className="small mb-1" style={{ color: '#A1A1AA' }}>
                  Phone
                </div>
                <a href="tel:+15550123456" className="text-white text-decoration-none small">
                  +1 555-0123-456
                </a>
              </div>

              <div className="col-sm-4 col-lg-auto">
                <div className="small mb-1" style={{ color: '#A1A1AA' }}>
                  Office
                </div>
                <span className="text-white small">
                  789 Elm Street, Springfield, Illinois 62704
                </span>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-lg-3">
            <div className="small mb-3" style={{ color: '#A1A1AA' }}>
              Navigation
            </div>
            <div className="row row-cols-2 g-2 small">
              <div className="col">
                <a href="#" className="text-white text-decoration-none d-inline-block py-1">
                  Home
                </a>
              </div>
              <div className="col">
                <a href="#about" className="text-white text-decoration-none d-inline-block py-1">
                  FAQ&apos;s
                </a>
              </div>
              <div className="col">
                <a href="#about" className="text-white text-decoration-none d-inline-block py-1">
                  About Us
                </a>
              </div>
              <div className="col">
                <a href="#blog" className="text-white text-decoration-none d-inline-block py-1">
                  Blog
                </a>
              </div>
              <div className="col">
                <a
                  href="#developments"
                  className="text-white text-decoration-none d-inline-block py-1"
                >
                  Listing Product
                </a>
              </div>
              <div className="col">
                <a href="#contact" className="text-white text-decoration-none d-inline-block py-1">
                  Agent
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-secondary border-opacity-50 my-4" />

        <div className="text-center small" style={{ color: '#A1A1AA' }}>
          &copy; {new Date().getFullYear()} Havenly Group, Inc. All rights reserved. Developed by{' '}
          <a
            href="https://github.com/Perfectfavour/real-estate-landing-page"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-decoration-underline"
          >
            Perfect Favour
          </a>
          .
        </div>
      </div>
    </footer>
  );
}

export default Footer;
