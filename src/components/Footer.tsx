import { brandLogoUrl } from "../data/branding";

export function Footer() {
  return (
    <footer className="site-footer" aria-label="Contact information">
      <div className="footer-inner">
        <a
          className="brand footer-brand"
          href="#top"
          aria-label="Portfolio home"
        >
          <img
            className="footer-logo"
            src={brandLogoUrl}
            alt=""
            loading="lazy"
          />
          Pixels-Creator
        </a>

        <address className="footer-contact">
          <a
            className="footer-contact-item"
            href="mailto:marctoubia2@gmail.com"
          >
            <span className="footer-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 6 9 7 9-7" />
              </svg>
            </span>
            <span>
              <span className="footer-contact-label">Email</span>
              marctoubia2@gmail.com
            </span>
          </a>
          <a className="footer-contact-item" href="tel:+33605813103">
            <span className="footer-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="6" y="2" width="12" height="20" rx="2" />
                <path d="M10 5h4M11 19h2" />
              </svg>
            </span>
            <span>
              <span className="footer-contact-label">Phone</span>
              06.05.81.31.03
            </span>
          </a>
          <div className="footer-contact-item">
            <span className="footer-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <span>
              <span className="footer-contact-label">Location</span>France
            </span>
          </div>

          <div className="footer-socials" aria-label="Social links">
            <a
              className="footer-contact-item footer-social-link footer-social-link-malt"
              href="https://www.malt.fr/profile/marctoubia"
              target="_blank"
              rel="noreferrer"
              aria-label="Malt profile"
              title="Malt"
            >
              <span className="footer-icon footer-icon-malt">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 18V6l4.5 6L14 6v12" />
                  <path d="M14 12 19 6v12" />
                </svg>
              </span>
            </a>

            <a
              className="footer-contact-item footer-social-link footer-social-link-linkedin"
              href="https://www.linkedin.com/in/marc-toubia-48b63397"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <span className="footer-icon footer-icon-linkedin">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.4 8.8a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8ZM5.2 10h2.4v8H5.2zM9.2 10h2.3v1.1h.1c.3-.6 1.1-1.3 2.4-1.3 2.5 0 3 1.7 3 3.9v4.3h-2.4v-3.8c0-.9 0-2-1.2-2s-1.4 1-1.4 1.9v3.9H9.2z" />
                </svg>
              </span>
            </a>
          </div>
        </address>
      </div>
    </footer>
  );
}
