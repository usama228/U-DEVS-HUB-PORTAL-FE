import AddCandidatePage from '../../components/Recruitment/AddCandidatePage';
import { ROUTES } from '../../routes/paths';

/**
 * HR → Recruitment → Add candidate  (/hr/recruitment/add)
 * Same form as Admin. Change it in components/Recruitment/AddCandidatePage.jsx, not here.
 */
const HrAddCandidate = () => <AddCandidatePage backTo={ROUTES.HR_RECRUITMENT} />;

export default HrAddCandidate;
