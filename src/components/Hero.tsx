import PropertySearchBar, { type PropertySearchFilters } from './PropertySearchBar';

function Hero() {
  const handleSearch = (filters: PropertySearchFilters) => {
    console.log('Searching properties:', filters);
  };

  return (
    <section className="hero-section position-relative d-flex flex-column justify-content-end min-vh-100 text-white">
      <img
        src="/images/hero-villa.webp"
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        alt="Modern luxury villa at dusk"
        decoding="async"
        fetchPriority="high"
      />

      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.18) 45%, rgba(0,0,0,0.72) 100%)',
        }}
      ></div>

      <div className="container position-relative px-3 px-lg-4 pb-4 pb-lg-5">
        <div className="col-md-9 col-lg-8">
          <h1 className="hero-title fw-semibold lh-sm mb-3">
            Build Your Future.
            <br />
            Own Your Space.
          </h1>
          <p
            className="lead fs-6 text-white mb-0"
            style={{ maxWidth: '60rem', opacity: 0.88 }}
          >
            Discover carefully curated properties and expertly developed communities designed for
            lasting value and an elevated lifestyle.
          </p>
        </div>

        <hr className="border-white border-opacity-50 my-4" />

        <PropertySearchBar onSearch={handleSearch} />
      </div>
    </section>
  );
}

export default Hero;