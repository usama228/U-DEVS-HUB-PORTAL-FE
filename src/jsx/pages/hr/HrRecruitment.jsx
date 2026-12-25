import RecruitmentPage from '../../components/Recruitment/RecruitmentPage';
import { ROUTES } from '../../routes/paths';

/**
 * HR → Recruitment  (/hr/recruitment)
 * Same page as Admin → Recruitment: board, Add candidate and move stage.
 * Change the page in components/Recruitment/RecruitmentPage.jsx, not here.
 */
const HrRecruitment = () => <RecruitmentPage addPath={ROUTES.HR_RECRUITMENT_ADD} />;

export default HrRecruitment;
