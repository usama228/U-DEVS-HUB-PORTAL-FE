import { toast } from 'react-toastify';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const WHATSAPP_NUMBER = '923249351851';

// Static data until the API is ready (matches the design)
const COURSES = [
    { id: 1, title: 'Full Stack Web Development', description: 'HTML5, CSS3, React, Node, MongoDB' },
    { id: 2, title: 'AI Content Creation', description: 'AI tools and Facebook monetization' },
    { id: 3, title: 'Ecommerce', description: 'Etsy and Shopify store setup' },
    { id: 4, title: 'Graphics Designer', description: 'Photoshop and Illustrator' },
];

const whatsappLink = (course) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I would like to know the price of ${course.title}.`)}`;

const StudentCourses = () => {
    usePageHeader({ title: 'Courses' });

    const handleEnroll = (course) => {
        // TODO: call the enroll service when the API is ready
        toast.info(`Enrollment request sent for ${course.title}`);
    };

    return (
        <div className="row">
            {COURSES.map((course) => (
                <div key={course.id} className="col-xl-3 col-md-6 mb-4">
                    <div className="card h-100" style={{ borderTop: '3px solid #1f5f8b', borderRadius: 12 }}>
                        <div className="card-body">
                            {/* Plain gradient block: no circle */}
                            <div
                                style={{
                                    height: 84,
                                    borderRadius: 8,
                                    background: 'linear-gradient(135deg, #1e3a8a, #2aa5b8)',
                                    marginBottom: 12,
                                }}
                            ></div>

                            <div className="fw-bold mb-1">{course.title}</div>
                            <small className="text-caption d-block mb-3">{course.description}</small>

                            <button
                                type="button"
                                className="btn btn-gradient btn-sm w-100 mb-2"
                                onClick={() => handleEnroll(course)}
                            >
                                Enroll
                            </button>
                            <a
                                className="btn btn-whatsapp btn-sm w-100"
                                href={whatsappLink(course)}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Ask price on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default StudentCourses;