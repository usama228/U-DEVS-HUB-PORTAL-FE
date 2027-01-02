import { ROLES } from '../../layouts/nav/roleMenus';
import StudentProfile from '../student/StudentProfile';

/** Instructor → Profile  (/instructor/profile): same design as Student → Profile */
const InstructorProfile = () => <StudentProfile role={ROLES.INSTRUCTOR} />;

export default InstructorProfile;
