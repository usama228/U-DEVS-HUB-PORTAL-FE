
import { Link } from 'react-router-dom';
import { InfoCard } from '../../components/common';
import { ROUTES } from '../../routes/paths';

import logoMark from '../../../assets/images/udevs-mark.png';
import logoWordmark from '../../../assets/images/udevs-wordmark.png';

// WhatsApp number from the shared component guide
const WHATSAPP_NUMBER = '923249351851';

// Static course data from the approved design pack
const COURSES = [
    {
        id: 1,
        title: 'Full Stack Web Development',
        description: 'HTML5, CSS3, React, Node, MongoDB',
        duration: '3 months',
    },
    {
        id: 2,
        title: 'AI Content Creation',
        description: 'AI tools and Facebook monetization',
        duration: '3 months',
    },
    {
        id: 3,
        title: 'Ecommerce',
        description: 'Etsy and Shopify store setup',
        duration: '3 months',
    },
    {
        id: 4,
        title: 'Graphics Designer',
        description: 'Photoshop and Illustrator',
        duration: '3 months',
    },
];

const getWhatsAppLink = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const Landing = () => {
    const scrollToCourses = () => {
        document.getElementById('courses')?.scrollIntoView({
            block: 'start',
        });
    };

    return (
        <div className="min-vh-100 d-flex flex-column bg-white">

            {/* ================= HEADER ================= */}

            <header className="border-bottom">
                <div className="container-fluid px-4 py-3">
                    <div className="d-flex flex-wrap align-items-center
                                    justify-content-between gap-3">

                        {/* Brand Logo */}
                        <Link
                            to={ROUTES.HOME}
                            className="d-flex align-items-center gap-2"
                            aria-label="UDevs Hub home"
                        >
                            <img
                                src={logoMark}
                                alt=""
                                style={{
                                    height: 42,
                                    width: 'auto',
                                }}
                            />

                            <img
                                src={logoWordmark}
                                alt="UDevs"
                                style={{
                                    height: 18,
                                    width: 'auto',
                                }}
                            />
                        </Link>

                        {/* Navigation */}
                        <nav
                            className="d-flex flex-wrap align-items-center gap-3"
                            aria-label="Main navigation"
                        >
                            <button
                                type="button"
                                className="btn btn-link text-decoration-none
                                           p-0 font-w400"
                                style={{ color: 'var(--muted)' }}
                                onClick={scrollToCourses}
                            >
                                Courses
                            </button>

                            <Link
                                to={ROUTES.SERVICES}
                                className="text-decoration-none"
                            >
                                Services
                            </Link>

                            <Link
                                to={ROUTES.LOGIN}
                                className="btn btn-outline-primary btn-sm"
                            >
                                Login
                            </Link>

                            <Link
                                to={ROUTES.SIGNUP}
                                className="btn btn-gradient btn-sm"
                            >
                                Register
                            </Link>
                        </nav>

                    </div>
                </div>
            </header>

            <main className="flex-grow-1">

                {/* ================= HERO ================= */}

                <section
                    className="container-fluid px-4 px-lg-5 py-5"
                    style={{
                        background: 'var(--brand-gradient)',
                        minHeight: 272,
                    }}
                    aria-labelledby="landing-heading"
                >
                    <div className="row align-items-center g-4">

                        {/* Hero Content */}
                        <div className="col-lg-8">

                            <h1
                                id="landing-heading"
                                className="text-white mb-3"
                            >
                                Learn a skill that pays. In three months.
                            </h1>

                            <p className="text-white font-w400 mb-4">
                                Web development, AI content, ecommerce
                                and graphic design. Physical and online
                                classes.
                            </p>

                            <div className="d-flex flex-wrap gap-2">

                                <Link
                                    to={ROUTES.SIGNUP}
                                    className="btn btn-light bg-white border-0"
                                    style={{ color: 'var(--navy)' }}
                                >
                                    Enroll now
                                </Link>

                                <a
                                    href={getWhatsAppLink(
                                        'Hi UDevs! I would like to know more about your courses.'
                                    )}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-whatsapp"
                                >
                                    WhatsApp us
                                </a>

                            </div>
                        </div>

                        {/* Hero Image Placeholder */}
                        <div className="col-lg-4">

                            <div
                                className="d-flex align-items-center
                                           justify-content-center
                                           text-center text-white
                                           font-w600 fs-18
                                           p-4 ms-lg-auto
                                           bg-white bg-opacity-10 rounded-lg"
                                style={{
                                    minHeight: 192,
                                    maxWidth: 338,
                                }}
                            >
                                Student photo + app screens
                            </div>

                        </div>

                    </div>
                </section>

                {/* ================= COURSES ================= */}

                <section
                    id="courses"
                    className="container-fluid px-4 py-4"
                    aria-labelledby="courses-heading"
                >
                    <h2
                        id="courses-heading"
                        className="mb-3"
                    >
                        Our courses
                    </h2>

                    <div className="row g-4">

                        {COURSES.map((course) => (
                            <div
                                key={course.id}
                                className="col-12 col-md-6 col-xl-3"
                            >
                                <InfoCard
                                    accent
                                    title={course.title}
                                    text={course.description}
                                >

                                    <span className="chip chip-info">
                                        {course.duration}
                                    </span>

                                    <div className="mt-3">
                                        <a
                                            href={getWhatsAppLink(
                                                `Hi UDevs! I would like to know the price and details of the ${course.title} course.`
                                            )}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-whatsapp btn-sm"
                                        >
                                            Ask price on WhatsApp
                                        </a>
                                    </div>

                                </InfoCard>
                            </div>
                        ))}

                    </div>
                </section>

            </main>

            {/* ================= FOOTER ================= */}

            <footer
                className="text-white px-4 py-3 mt-auto"
                style={{
                    background: 'var(--navy)',
                }}
            >
                <div className="d-flex flex-wrap align-items-center
                                justify-content-between gap-3 fs-12">

                    {/* Quick Links */}
                    <nav
                        className="d-flex flex-wrap align-items-center gap-1"
                        aria-label="Footer navigation"
                    >
                        <span>Quick links:</span>

                        <Link
                            to={ROUTES.HOME}
                            className="text-white"
                            onClick={() => window.scrollTo(0, 0)}
                        >
                            Home
                        </Link>

                        <span aria-hidden="true">·</span>

                        <button
                            type="button"
                            className="btn btn-link text-white
                                       text-decoration-none p-0 fs-12"
                            onClick={scrollToCourses}
                        >
                            Courses
                        </button>

                        <span aria-hidden="true">·</span>

                        <Link
                            to={ROUTES.SERVICES}
                            className="text-white"
                        >
                            Services
                        </Link>

                        <span aria-hidden="true">·</span>

                        <Link
                            to={ROUTES.LOGIN}
                            className="text-white"
                        >
                            Login
                        </Link>

                        <span aria-hidden="true">·</span>

                        <Link
                            to={ROUTES.SIGNUP}
                            className="text-white"
                        >
                            Register
                        </Link>
                    </nav>

                    {/* Social Media */}
                    <div className="d-flex flex-wrap align-items-center gap-1">

                        <span>Facebook</span>
                        <span aria-hidden="true">·</span>

                        <span>LinkedIn</span>
                        <span aria-hidden="true">·</span>

                        <span>Instagram</span>
                        <span aria-hidden="true">·</span>

                        <span>YouTube</span>
                        <span aria-hidden="true">·</span>

                        <a
                            href={getWhatsAppLink(
                                'Hi UDevs! I would like to get more information.'
                            )}
                            className="text-white"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            WhatsApp
                        </a>

                    </div>

                    {/* Contact Information */}
                    <div className="d-flex flex-wrap align-items-center gap-1">

                        <a
                            href="https://www.udevspvtltd.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white"
                        >
                            www.udevspvtltd.com
                        </a>

                        <span aria-hidden="true">·</span>

                        <a
                            href="mailto:hr@udevs.company"
                            className="text-white"
                        >
                            hr@udevs.company
                        </a>

                    </div>

                </div>
            </footer>

        </div>
    );
};

export default Landing;
