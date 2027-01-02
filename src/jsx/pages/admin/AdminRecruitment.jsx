import RecruitmentPage from '../../components/Recruitment/RecruitmentPage';
import { ROUTES } from '../../routes/paths';

/**
 * Admin → Recruitment  (/admin/recruitment)
 * Same page as HR → Recruitment (design: "Admins see the same board as HR").
 * Change the page in components/Recruitment/RecruitmentPage.jsx, not here.
 */
const AdminRecruitment = () => <RecruitmentPage addPath={ROUTES.ADMIN_RECRUITMENT_ADD} />;

export default AdminRecruitment;
