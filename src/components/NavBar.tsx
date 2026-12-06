import { useState } from 'react';
import Button from './Button';

type NavKey = 'home' | 'about' | 'services' | 'projects' | 'contact';

const NAV_ITEMS: { key: NavKey; label: string; href: string }[] = [
  { key: 'home', label: 'Home', href: '#' },
  { key: 'about', label: 'About Us', href: '#about' },
  { key: 'services', label: 'Services', href: '#services' },
  { key: 'projects', label: 'Projects', href: '#projects' },
  { key: 'contact', label: 'Contact Us', href: '#contact' },
];

function NavBar() {
  const [activeNav, setActiveNav] = useState<NavKey>('home');

  const navigateToSection = (key: NavKey, href: string) => {
    setActiveNav(key);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const focusPropertySearch = () => {
    const searchBar = document.getElementById('propertySearchBar');
    const searchInput = document.getElementById('searchLookingFor') as HTMLInputElement | null;
    searchBar?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (searchInput) {
      searchInput.focus({ preventScroll: true });
      window.setTimeout(() => {
        searchInput.focus({ preventScroll: true });
      }, 350);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark position-absolute top-0 start-0 end-0 z-3 py-3">
      <div className="container px-3 px-lg-4">
        <a
          className="navbar-brand d-flex align-items-center gap-2 fw-semibold text-white"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            navigateToSection('home', '#');
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M3 20L9.5 4H14.5L21 20H17.5L15.8 15.5H8.2L6.5 20H3ZM9.4 12.5H14.6L12 5.8L9.4 12.5Z"
              fill="#D7AE58"
            />
          </svg>
          <span>Havenly</span>
        </a>

        <Button
          className="navbar-toggler border-0"
          data-bs-toggle="collapse"
          data-bs-target="#havenlyNavbar"
          aria-controls="havenlyNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </Button>

        <div className="collapse navbar-collapse havenly-navbar-collapse" id="havenlyNavbar">
          <ul className="navbar-nav mx-auto my-3 my-lg-0 havenly-nav-pill gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <li key={item.key} className="nav-item">
                  <a
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection(item.key, item.href);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="d-flex align-items-center gap-3">
            <Button
              className="btn btn-link text-white p-1 border-0"
              aria-label="Search properties"
              onClick={focusPropertySearch}
            >
              <i className="bi bi-search fs-5"></i>
            </Button>

            <Button onClick={() => navigateToSection('contact', '#contact')}>
              Contact Our Agent
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
