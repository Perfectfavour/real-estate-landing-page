function BrandLogoList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className="d-flex align-items-center gap-5 pe-5 flex-shrink-0"
      aria-hidden={duplicate || undefined}
    >
      <div className="partner-logo-item">
        <svg height="30" viewBox="0 0 124 32" fill="none" role={duplicate ? undefined : 'img'} aria-label={duplicate ? undefined : 'PayPal'}>
          <g transform="translate(2, 4)">
            <path
              fill="#003087"
              d="M7.076 21.338H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.022.382 5.466 0 5.992 0h7.46c2.57 0 4.577.555 5.758 1.815 1.127 1.207 1.458 2.919.983 5.093-.72 3.303-2.924 4.956-6.611 4.956h-2.14c-.526 0-.97.382-1.048.9l-1.076 6.814z"
            />
            <path
              fill="#0079C1"
              d="M18.454 6.538c-.815-1.01-2.148-1.522-4.088-1.522H8.385l-1.92 12.164h3.69l1.107-7.014h1.76c2.513 0 4.195-.89 4.674-3.628z"
            />
          </g>
          <text x="30" y="22" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="800" fontStyle="italic" letterSpacing="-0.5">
            <tspan fill="#003087">Pay</tspan>
            <tspan fill="#0079C1">Pal</tspan>
          </text>
        </svg>
      </div>

      <div className="partner-logo-item">
        <svg height="28" viewBox="0 0 148 32" fill="none" role={duplicate ? undefined : 'img'} aria-label={duplicate ? undefined : 'Atlassian'}>
          <g transform="translate(2, 4)">
            <path
              fill="#0052CC"
              d="M7.1 11.4c-.4-.5-1.1-.4-1.4.2L.1 22.8c-.3.6.1 1.2.8 1.2h7.6c.4 0 .7-.2.9-.6 1.5-3.2.6-8-2.3-12z"
            />
            <path
              fill="#2684FF"
              d="M11.6 1.3c-2.2 3.5-2.4 7.8-.7 12.1l4.8 9.9c.2.4.5.7 1 .7h7.4c.6 0 1-.6.7-1.2L13.1 1.3c-.3-.6-1.2-.6-1.5 0z"
            />
          </g>
          <text x="32" y="22" fill="#0052CC" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="800" letterSpacing="0.3">
            ATLASSIAN
          </text>
        </svg>
      </div>

      <div className="partner-logo-item">
        <svg height="32" viewBox="0 0 124 32" fill="none" role={duplicate ? undefined : 'img'} aria-label={duplicate ? undefined : 'Shopify'}>
          <g transform="translate(2, 3) scale(1.08)">
            <path
              fill="#95BF47"
              d="M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023z"
            />
            <path
              fill="#5E8E3E"
              d="M15.936 2.834c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z"
            />
            <path
              fill="#FFFFFF"
              d="M11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01z"
            />
          </g>
          <text x="34" y="23" fill="#1A1A1A" fontFamily="Inter, sans-serif" fontSize="19" fontWeight="700" fontStyle="italic" letterSpacing="-0.5">
            shopify
          </text>
        </svg>
      </div>

      <div className="partner-logo-item">
        <svg height="42" viewBox="0 0 132 42" fill="none" role={duplicate ? undefined : 'img'} aria-label={duplicate ? undefined : 'Amazon'}>
          <text
            x="4"
            y="25"
            fill="#1A1A1A"
            fontFamily="Inter, sans-serif"
            fontSize="26"
            fontWeight="700"
            letterSpacing="-0.8"
          >
            amazon
          </text>
          <path
            d="M19 31C42 40 78 40 104 30"
            stroke="#FF9900"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M99 26.5L106 30L101 36"
            stroke="#FF9900"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="partner-logo-item">
        <svg height="40" viewBox="0 0 162 40" fill="none" role={duplicate ? undefined : 'img'} aria-label={duplicate ? undefined : 'Vodafone'}>
          <circle cx="20" cy="20" r="16" fill="#E60000" />
          <path
            fill="#FFFFFF"
            d="M22.2 10.5c-4.5 1.1-7.2 4.8-6.4 9.2.7 3.8 3.9 6.2 7.5 5.4 3-.7 4.7-3.4 3.8-6.1-.8-2.3-3.2-3.4-5.4-2.5 0-2.6 1.5-4.8 3.9-5.6-.7-.5-2-.7-3.4-.4z"
          />
          <text
            x="43"
            y="27"
            fill="#E60000"
            fontFamily="Inter, sans-serif"
            fontSize="23"
            fontWeight="600"
            letterSpacing="-0.5"
          >
            vodafone
          </text>
        </svg>
      </div>

      <div className="partner-logo-item">
        <svg height="30" viewBox="0 0 138 32" fill="none" role={duplicate ? undefined : 'img'} aria-label={duplicate ? undefined : 'Mailchimp'}>
          <circle cx="15" cy="16" r="11" stroke="#1A1A1A" strokeWidth="2" />
          <circle cx="12" cy="15" r="1.4" fill="#1A1A1A" />
          <circle cx="18" cy="15" r="1.4" fill="#1A1A1A" />
          <path
            d="M11 19C13 21 17 21 19 19"
            stroke="#1A1A1A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <text
            x="32"
            y="21"
            fill="#1A1A1A"
            fontFamily="Inter, sans-serif"
            fontSize="17"
            fontWeight="700"
            letterSpacing="-0.4"
          >
            mailchimp
          </text>
        </svg>
      </div>

      <div className="partner-logo-item">
        <svg height="28" viewBox="0 0 112 32" fill="none" role={duplicate ? undefined : 'img'} aria-label={duplicate ? undefined : 'Gumroad'}>
          <text
            x="4"
            y="22"
            fill="#1A1A1A"
            fontFamily="Inter, sans-serif"
            fontSize="19"
            fontWeight="800"
            letterSpacing="-0.7"
          >
            GUMROAD
          </text>
        </svg>
      </div>

      <div className="partner-logo-item">
        <svg height="28" viewBox="0 0 116 32" fill="none" role={duplicate ? undefined : 'img'} aria-label={duplicate ? undefined : 'Allianz'}>
          <text
            x="4"
            y="21"
            fill="#003781"
            fontFamily="Inter, sans-serif"
            fontSize="18"
            fontWeight="700"
            letterSpacing="-0.3"
          >
            Allianz
          </text>
          <circle cx="84" cy="16" r="10" stroke="#003781" strokeWidth="2" />
          <path d="M80 11V21M84 10V22M88 11V21" stroke="#003781" strokeWidth="2" />
        </svg>
      </div>

      <div className="partner-logo-item">
        <svg height="30" viewBox="0 0 92 32" fill="none" role={duplicate ? undefined : 'img'} aria-label={duplicate ? undefined : 'FedEx'}>
          <text
            x="4"
            y="22"
            fontFamily="Inter, sans-serif"
            fontSize="21"
            fontWeight="800"
            letterSpacing="-0.8"
          >
            <tspan fill="#4D148C">Fed</tspan>
            <tspan fill="#FF6600">Ex</tspan>
          </text>
        </svg>
      </div>

      <div className="partner-logo-item">
        <svg height="32" viewBox="0 0 176 32" fill="none" role={duplicate ? undefined : 'img'} aria-label={duplicate ? undefined : 'Mercedes-Benz'}>
          <g transform="translate(2, 2) scale(1.16)">
            <path
              fill="#1A1A1A"
              d="M12 0c6.623 0 12 5.377 12 12s-5.377 12-12 12S0 18.623 0 12S5.377 0 12 0M3.245 17.539A10.36 10.36 0 0 0 12 22.36c3.681 0 6.917-1.924 8.755-4.821L12 14.203zm10.663-6.641l7.267 5.915A10.3 10.3 0 0 0 22.36 12c0-5.577-4.417-10.131-9.94-10.352zm-2.328-9.25C6.057 1.869 1.64 6.423 1.64 12c0 1.737.428 3.374 1.185 4.813l7.267-5.915z"
            />
          </g>
          <text
            x="36"
            y="22"
            fill="#1A1A1A"
            fontFamily="Inter, sans-serif"
            fontSize="16"
            fontWeight="600"
            letterSpacing="-0.3"
          >
            Mercedes-Benz
          </text>
        </svg>
      </div>

      <div className="partner-logo-item">
        <svg height="30" viewBox="0 0 124 32" fill="none" role={duplicate ? undefined : 'img'} aria-label={duplicate ? undefined : 'Google'}>
          <g transform="translate(2, 4)">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
            />
          </g>
          <text x="33" y="22" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="600" letterSpacing="-0.5">
            <tspan fill="#4285F4">G</tspan>
            <tspan fill="#EA4335">o</tspan>
            <tspan fill="#FBBC05">o</tspan>
            <tspan fill="#4285F4">g</tspan>
            <tspan fill="#34A853">l</tspan>
            <tspan fill="#EA4335">e</tspan>
          </text>
        </svg>
      </div>

      <div className="partner-logo-item">
        <svg height="30" viewBox="0 0 184 32" fill="none" role={duplicate ? undefined : 'img'} aria-label={duplicate ? undefined : 'Bank of America'}>
          <text
            x="2"
            y="21"
            fill="#012169"
            fontFamily="Inter, sans-serif"
            fontSize="14.5"
            fontWeight="800"
            letterSpacing="0.2"
          >
            BANK OF AMERICA
          </text>
          <g transform="translate(152, 4)">
            <path
              fill="#E31837"
              d="M0 3.25v2.214h24V3.25zm0 4.155v2.214h24V7.405zm0 4.155v2.214h24v-2.214zm0 4.155v2.214h24v-2.214zm0 4.155v2.214h24v-2.214zM12 0l-3.882 3.25h7.764z"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

function PartnerLogos() {
  return (
    <section className="w-100 py-4 py-lg-5 bg-white overflow-hidden" aria-label="Trusted Partners">
      <div className="partner-marquee">
        <div className="partner-marquee-track">
          <BrandLogoList />
          <BrandLogoList duplicate />
        </div>
      </div>
    </section>
  );
}

export default PartnerLogos;
