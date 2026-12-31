import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { InfoCard } from '../../components/common';
import { ROUTES } from '../../routes/paths';
import { whatsappLink as getWhatsAppLink } from '../../../constants/contact';
import { getPublicCourses } from '../../../services/CourseService';

import logoMark from '../../../assets/images/udevs-mark.png';
import logoWordmark from '../../../assets/images/udevs-wordmark.png';
import hostingerPartner from '../../../assets/images/hostinger-partner.jpeg';


// ================= DUMMY COURSES =================

// Change to false when actual courses are available from Admin.
const SHOW_DUMMY_COURSES = true;

const dummyCourses = [
    {
        id: 'dummy-1',
        name: 'UI/UX Design',
        description:
            'Learn user interface design, wireframing, prototyping and professional Figma workflows.',
        duration: '3 Months',
        isDummy: true,
    },
    {
        id: 'dummy-2',
        name: 'Digital Marketing',
        description:
            'Master social media marketing, paid advertising and digital brand development.',
        duration: '3 Months',
        isDummy: true,
    },
    {
        id: 'dummy-3',
        name: 'Video Editing',
        description:
            'Create professional videos using Adobe Premiere Pro, transitions and visual effects.',
        duration: '3 Months',
        isDummy: true,
    },
    {
        id: 'dummy-4',
        name: 'Python Programming',
        description:
            'Learn Python fundamentals, problem solving, automation and application development.',
        duration: '3 Months',
        isDummy: true,
    },
    {
        id: 'dummy-5',
        name: 'WordPress Development',
        description:
            'Build responsive business websites using WordPress, Elementor and professional themes.',
        duration: '3 Months',
        isDummy: true,
    },
    {
        id: 'dummy-6',
        name: 'Data Analytics',
        description:
            'Learn data analysis, visualization and interactive dashboard creation using Power BI.',
        duration: '3 Months',
        isDummy: true,
    },
    {
        id: 'dummy-7',
        name: 'Mobile App Development',
        description:
            'Build modern mobile applications using React Native and practical development tools.',
        duration: '3 Months',
        isDummy: true,
    },
    {
        id: 'dummy-8',
        name: 'Search Engine Optimization',
        description:
            'Learn keyword research, on-page optimization and strategies to improve search rankings.',
        duration: '3 Months',
        isDummy: true,
    },
];


const Landing = () => {

    // ================= COURSE STATES =================

    const [courses, setCourses] = useState([]);
    const [coursesLoading, setCoursesLoading] = useState(true);


    // ================= FETCH COURSES =================

    // Courses are managed through Admin -> Courses.

    useEffect(() => {
        let isActive = true;

        getPublicCourses()
            .then((list) => {
                if (isActive) {
                    setCourses(Array.isArray(list) ? list : []);
                }
            })
            .catch(() => {
                if (isActive) {
                    setCourses([]);
                }
            })
            .finally(() => {
                if (isActive) {
                    setCoursesLoading(false);
                }
            });

        return () => {
            isActive = false;
        };
    }, []);


    // ================= DISPLAY COURSES =================

    // Prevent duplicate course names.

    const normalizeName = (name) =>
        String(name ?? '')
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '');

    const existingCourseNames = new Set(
        courses.map((course) => normalizeName(course.name))
    );

    const availableDummyCourses = dummyCourses.filter(
        (course) =>
            !existingCourseNames.has(normalizeName(course.name))
    );

    // Fill remaining positions to display eight courses.

    const remainingCourses = Math.max(0, 8 - courses.length);

    const displayCourses = [
        ...courses,
        ...(SHOW_DUMMY_COURSES && !coursesLoading
            ? availableDummyCourses.slice(0, remainingCourses)
            : []),
    ];


    // ================= SCROLL TO COURSES =================

    const scrollToCourses = () => {
        document.getElementById('courses')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };


    return (
        <div className="min-vh-100 d-flex flex-column bg-white">

            {/* ================= HEADER ================= */}

            <header className="border-bottom">

                <div className="container-fluid px-4 py-3">

                    <div
                        className="d-flex flex-wrap align-items-center
                                   justify-content-between gap-3"
                    >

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
                                style={{
                                    color: 'var(--muted)',
                                }}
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
                                    style={{
                                        color: 'var(--navy)',
                                    }}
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


                    {/* Loading State */}

                    {coursesLoading && (
                        <p className="text-caption">
                            Loading courses...
                        </p>
                    )}


                    {/* Empty State */}

                    {!coursesLoading && displayCourses.length === 0 && (
                        <p className="text-caption">
                            Courses will be listed here soon.
                            Ask us on WhatsApp for details.
                        </p>
                    )}


                    {/* Course Cards */}

                    <div className="row g-4">

                        {displayCourses.map((course) => (

                            <div
                                key={course.id}
                                className="col-12 col-md-6 col-xl-3"
                            >

                                <InfoCard
                                    accent
                                    title={course.name}
                                    text={course.description}
                                >

                                    {/* Course Duration */}

                                    <span className="chip chip-info">
                                        {course.duration}
                                    </span>


                                    {/* Course Price */}

                                    {course.price && (
                                        <span className="chip chip-success ms-1">
                                            {course.price}
                                        </span>
                                    )}


                                    {/* Dummy Course Indicator */}

                                    {course.isDummy && (
                                        <span className="chip chip-info ms-1">
                                            Sample
                                        </span>
                                    )}


                                    {/* WhatsApp Button */}

                                    <div className="mt-3">

                                        <a
                                            href={getWhatsAppLink(
                                                course.isDummy
                                                    ? `Hi UDevs! Do you offer a course in ${course.name}?`
                                                    : `Hi UDevs! I would like to know the price and details of the ${course.name} course.`
                                            )}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-whatsapp btn-sm"
                                        >
                                            {course.isDummy || course.price
                                                ? 'Ask on WhatsApp'
                                                : 'Ask price on WhatsApp'}
                                        </a>

                                    </div>

                                </InfoCard>

                            </div>

                        ))}

                    </div>

                </section>


                {/* ================= AFFILIATED PARTNER ================= */}

                <section
                    className="container-fluid px-4 pt-3 pb-4"
                    aria-labelledby="partner-heading"
                >

                    <div
                        className="d-flex flex-column
                                   align-items-center
                                   justify-content-center
                                   text-center"
                    >

                        {/* Partner Heading with Dividers */}

                        <div
                            className="d-flex align-items-center
                                       justify-content-center
                                       gap-3 w-100 mb-3"
                        >

                            <div
                                aria-hidden="true"
                                className="flex-grow-1 border-top"
                                style={{
                                    maxWidth: 160,
                                }}
                            />

                            <h2
                                id="partner-heading"
                                className="fs-12 font-w600
                                           text-uppercase mb-0"
                                style={{
                                    color: 'var(--navy)',
                                    letterSpacing: '1.5px',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                Affiliated Partner
                            </h2>

                            <div
                                aria-hidden="true"
                                className="flex-grow-1 border-top"
                                style={{
                                    maxWidth: 160,
                                }}
                            />

                        </div>


                        {/* Hostinger Partner Logo */}

                        <div
                            className="d-flex align-items-center
                                       justify-content-center"
                        >

                            <img
                                src={hostingerPartner}
                                alt="Hostinger Partner"
                                className="img-fluid"
                                width={200}
                                height={75}
                                loading="lazy"
                                style={{
                                    width: 200,
                                    maxWidth: '100%',
                                    height: 'auto',
                                    objectFit: 'contain',
                                    display: 'block',
                                }}
                            />

                        </div>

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

                <div
                    className="d-flex flex-wrap align-items-center
                               justify-content-between gap-3 fs-12"
                >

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

                    <div
                        className="d-flex flex-wrap
                                   align-items-center gap-1"
                    >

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

                    <div
                        className="d-flex flex-wrap
                                   align-items-center gap-1"
                    >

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