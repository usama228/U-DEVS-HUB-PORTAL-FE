// cspell:words udevs wordmark udevspvtltd
import { Link } from "react-router-dom";
import { ROUTES } from "../../routes/paths";
import { InfoBand } from "../../components/common";
import { WHATSAPP_DISPLAY, whatsappLink as getWhatsAppLink } from "../../../constants/contact";

import logoMark from "../../../assets/images/udevs-mark.png";
import logoWordmark from "../../../assets/images/udevs-wordmark.png";


const SERVICES = [
  {
    title: "Web Hosting",
    description: "Fast, secure hosting for business websites, with email and SSL.",
    tags: ["Websites", "Email"],
  },
  {
    title: "Servers",
    description: "Managed hosting servers set up and maintained by the UDevs team.",
    tags: ["Managed", "Monitoring"],
  },
  {
    title: "Cloud Servers",
    description: "Scalable cloud infrastructure that grows with your traffic.",
    tags: ["Scalable", "Backups"],
  },
  {
    title: "VPS",
    description: "Dedicated resources and full control for apps and larger sites.",
    tags: ["Full access", "Scalable"],
  },
  {
    title: "Domains",
    description: "Search, register and renew your domain name in one place.",
    tags: ["Register", "Renew"],
  },
];

function renderWhatsAppButton(service, label, small = false) {
  const message = service
    ? `Hello UDevs, I would like to know the pricing and details for ${service}.`
    : "Hello UDevs, I would like to know more about your services.";

  const className = `btn btn-whatsapp${small ? " btn-sm" : ""}`;
  const style = small ? styles.smallWhatsApp : styles.whatsApp;

  return (
    <a
      href={getWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={style}
    >
      {label}
    </a>
  );
}

function Services() {
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <Link to={ROUTES.HOME} style={styles.logo} aria-label="UDevs home">
          <img src={logoMark} alt="" style={styles.logoMark} />
          <img src={logoWordmark} alt="UDevs" style={styles.logoWordmark} />
        </Link>

        <nav
          className="d-flex flex-wrap align-items-center gap-3"
          aria-label="Main navigation"
        >
          <Link to={ROUTES.HOME} style={styles.navLink}>
            Courses
          </Link>
          <Link to={ROUTES.SERVICES} style={styles.activeLink} aria-current="page">
            Services
          </Link>
          <Link to={ROUTES.LOGIN} className="btn btn-outline-primary btn-sm">
            Login
          </Link>
          <Link to={ROUTES.SIGNUP} className="btn btn-gradient btn-sm">
            Register
          </Link>
        </nav>
      </header>

      <main style={styles.main}>
        <section style={styles.hero}>
          <div style={styles.heroContent}>
            <h1 style={styles.heroHeading}>
              Hosting, servers and domains for your business.
            </h1>
            <p style={styles.heroDescription}>
              Everything your website or app needs to stay online, from one trusted team.
            </p>
            <div style={styles.actions}>
              <Link to={ROUTES.SIGNUP} className="btn" style={styles.getStarted}>
                Get started
              </Link>
              {renderWhatsAppButton(null, "WhatsApp us")}
            </div>
          </div>
          <div style={styles.illustration}>Server and cloud illustration</div>
        </section>

        <section style={styles.servicesSection} aria-labelledby="services-heading">
          <h2 id="services-heading" style={styles.sectionHeading}>
            What we provide
          </h2>
          <div className="udevs-services-grid" style={styles.grid}>
            {SERVICES.map((service) => (
              <article key={service.title} style={styles.serviceCard}>
                <h3 style={styles.cardHeading}>{service.title}</h3>
                <p style={styles.cardDescription}>{service.description}</p>
                <div style={styles.tags}>
                  {service.tags.map((tag) => (
                    <span key={tag} className="chip chip-info">
                      {tag}
                    </span>
                  ))}
                </div>
                <div style={styles.cardAction}>
                  {renderWhatsAppButton(
                    service.title,
                    "Ask price on WhatsApp",
                    true
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-4">
            <InfoBand
              title="WhatsApp inquiries"
              text="Contact our WhatsApp for more info about pricing and service plans."
            >
              <a
                href={getWhatsAppLink("Hello UDevs, I would like to know more about your pricing and service plans.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <i className="fa-brands fa-whatsapp me-2" aria-hidden="true" />
                {WHATSAPP_DISPLAY}
              </a>
            </InfoBand>
          </div>
        </section>

        <section style={styles.orderSection}>
          <div style={styles.orderBanner}>
            <div>
              <h3 style={styles.orderHeading}>Ready to order?</h3>
              <p style={styles.orderDescription}>
                Create an account, choose a service and send your request.
              </p>
            </div>
            <Link to={ROUTES.SIGNUP} className="btn btn-gradient" style={styles.register}>
              Register
            </Link>
          </div>
        </section>
      </main>

      <footer
        className="text-white px-4 py-3 mt-auto"
        style={styles.footer}
      >
        <div style={styles.footerGroup}>
          <span>Quick links: </span>
          <Link to={ROUTES.HOME} style={styles.footerLink}>
            Home
          </Link>
          <span aria-hidden="true"> · </span>
          <Link to={ROUTES.HOME} style={styles.footerLink}>
            Courses
          </Link>
          <span aria-hidden="true"> · </span>
          <Link to={ROUTES.SERVICES} style={styles.footerLink}>
            Services
          </Link>
          <span aria-hidden="true"> · </span>
          <Link to={ROUTES.LOGIN} style={styles.footerLink}>
            Login
          </Link>
          <span aria-hidden="true"> · </span>
          <Link to={ROUTES.SIGNUP} style={styles.footerLink}>
            Register
          </Link>
        </div>

        <div style={styles.footerGroup}>
          <span>Facebook · LinkedIn · Instagram · YouTube · </span>
          <a
            href={getWhatsAppLink("Hello UDevs, I would like to know more about your services.")}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.footerLink}
          >
            WhatsApp
          </a>
        </div>

        <div style={styles.footerGroup}>
          <a
            href="https://www.udevspvtltd.com"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.footerLink}
          >
            www.udevspvtltd.com
          </a>
          <span aria-hidden="true"> · </span>
          <a href="mailto:hr@udevs.company" style={styles.footerLink}>
            hr@udevs.company
          </a>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    background: "#ffffff",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  main: {
    flex: "1 0 auto",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "16px",
    padding: "16px 30px",
    borderBottom: "1px solid var(--line, #DCE6EF)",
    background: "#ffffff",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    textDecoration: "none",
  },
  logoMark: { height: "42px", width: "auto" },
  logoWordmark: { height: "18px", width: "auto" },
  navLink: {
    color: "var(--mut, #5B6489)",
    fontSize: "13px",
    textDecoration: "none",
  },
  activeLink: {
    color: "var(--ocean, #27658C)",
    fontSize: "13px",
    fontWeight: 600,
    textDecoration: "none",
  },
  hero: {
    background: "var(--brand-gradient, var(--g, linear-gradient(135deg, #272966 0%, #27658C 55%, #21A9BF 100%)))",
    padding: "24px 36px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "24px",
  },
  heroContent: { flex: "1 1 650px", minWidth: 0 },
  heroHeading: {
    color: "#ffffff",
    fontSize: "clamp(24px, 2.5vw, 32px)",
    fontWeight: 800,
    lineHeight: 1.2,
    margin: 0,
  },
  heroDescription: {
    color: "#D5F1F7",
    fontSize: "15px",
    lineHeight: 1.6,
    margin: "8px 0 16px",
  },
  actions: { display: "flex", flexWrap: "wrap", gap: "10px" },
  getStarted: {
    background: "#ffffff",
    color: "var(--navy, #20275D)",
    borderRadius: "12px",
    padding: "10px 20px",
    fontWeight: 600,
    textDecoration: "none",
  },
  whatsApp: {
    background: "#25A55A",
    color: "#ffffff",
    borderRadius: "12px",
    padding: "10px 20px",
    fontWeight: 600,
    textDecoration: "none",
  },
  smallWhatsApp: {
    background: "#25A55A",
    color: "#ffffff",
    display: "inline-block",
    maxWidth: "100%",
    boxSizing: "border-box",
    padding: "6px 14px",
    border: "0",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: 600,
    lineHeight: 1.5,
    whiteSpace: "normal",
    textAlign: "center",
    textDecoration: "none",
  },
  illustration: {
    flex: "0 1 338px",
    width: "100%",
    minHeight: "124px",
    borderRadius: "22px",
    background: "rgba(255, 255, 255, 0.13)",
    display: "grid",
    placeItems: "center",
    padding: "20px",
    color: "#ffffff",
    fontSize: "17px",
    fontWeight: 600,
    textAlign: "center",
  },
  servicesSection: { padding: "18px 24px" },
  sectionHeading: {
    fontSize: "25px",
    color: "var(--navy, #20275D)",
    fontWeight: 700,
    margin: "0 0 14px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
    gap: "24px",
    alignItems: "stretch",
  },
  serviceCard: {
    boxSizing: "border-box",
    minWidth: 0,
    height: "auto",
    padding: "18px",
    background: "#ffffff",
    border: "1px solid var(--line, #DCE6EF)",
    borderTop: "4px solid var(--ocean, #27658C)",
    borderRadius: "16px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    overflowWrap: "anywhere",
  },
  cardHeading: {
    margin: "0 0 6px",
    color: "var(--navy, #20275D)",
    fontSize: "17px",
    fontWeight: 600,
    lineHeight: 1.5,
  },
  cardDescription: {
    margin: 0,
    color: "var(--mut, #5B6489)",
    fontSize: "14px",
    lineHeight: 1.5,
  },
  tags: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    marginTop: "16px",
  },
  cardAction: { marginTop: "14px", maxWidth: "100%" },
  orderSection: { padding: "0 24px 24px" },
  orderBanner: {
    background: "var(--ice, #EAF6FA)",
    border: "1px solid var(--line, #DCE6EF)",
    borderRadius: "16px",
    padding: "14px 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "16px",
  },
  orderHeading: {
    color: "var(--navy, #20275D)",
    fontSize: "16px",
    fontWeight: 600,
    margin: "0 0 3px",
  },
  orderDescription: {
    color: "var(--mut, #5B6489)",
    fontSize: "14px",
    margin: 0,
  },
  register: { padding: "10px 20px", borderRadius: "12px" },
  footer: {
    background: "var(--navy, #20275D)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "12px 24px",
    flexShrink: 0,
    fontSize: "12px",
    lineHeight: 1.5,
  },
  footerGroup: {
    minWidth: 0,
    overflowWrap: "anywhere",
  },
  footerLink: {
    color: "inherit",
    textDecoration: "none",
  },
};

export default Services;
