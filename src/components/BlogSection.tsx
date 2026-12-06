import Button from './Button';

interface BlogArticle {
  date: string;
  title: string;
  image: string;
  alt: string;
  href: string;
}

const ARTICLES: BlogArticle[] = [
  {
    date: 'Dec 20, 2024',
    title: '5 Essential Real Estate Trends to Watch in 2025',
    image: '/images/blog-1.webp',
    alt: 'Contemporary sunlit apartment living room',
    href: '#contact',
  },
  {
    date: 'Dec 20, 2024',
    title: 'Shaping the Future of Property Investment',
    image: '/images/blog-2.webp',
    alt: 'Modern glass high-rise towers at dusk',
    href: '#contact',
  },
  {
    date: 'Dec 20, 2024',
    title: 'Transforming the Property Landscape',
    image: '/images/blog-3.webp',
    alt: 'Modern architectural residence with infinity pool',
    href: '#contact',
  },
];

function BlogSection() {
  return (
    <section id="blog" className="py-5 my-lg-4">
      <div className="container px-3 px-lg-4">
        <div className="row g-4 align-items-start mb-4 mb-lg-5">
          <div className="col-md-5">
            <h2 className="section-heading fw-semibold lh-sm text-dark mb-0">
              Stay Updated with the
              <br />
              Latest from EndeOnline
            </h2>
          </div>

          <div className="col-md-7">
            <p className="text-secondary small lh-base mb-3" style={{ maxWidth: '34rem' }}>
              Transforming homes, transforming lives: Havenly Real Estate&apos;s amazing home
              projects
            </p>
            <Button>
              <span>More Articles</span>
              <i className="bi bi-arrow-right"></i>
            </Button>
          </div>
        </div>

        <div className="row row-cols-1 row-cols-md-3 g-4">
          {ARTICLES.map((article) => (
            <div key={article.title} className="col">
              <article className="h-100 d-flex flex-column">
                <div className="rounded-3 overflow-hidden mb-3">
                  <img
                    src={article.image}
                    alt={article.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-100 object-fit-cover d-block"
                    style={{ height: '270px' }}
                  />
                </div>

                <time className="text-secondary small mb-2" dateTime="2024-12-20">
                  {article.date}
                </time>

                <h3 className="h5 fw-semibold lh-sm text-dark mb-3">{article.title}</h3>

                <a
                  href={article.href}
                  className="d-inline-flex align-items-center gap-2 text-decoration-none fw-medium small mt-auto"
                  style={{ color: 'var(--havenly-gold-text)' }}
                >
                  <span>See Details</span>
                  <i className="bi bi-arrow-right"></i>
                </a>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
