import AddCandidatePage from '../../components/Recruitment/AddCandidatePage';
import { ROUTES } from '../../routes/paths';

/**
 * Admin → Recruitment → Add candidate  (/admin/recruitment/add)
 * Same form as HR. Change it in components/Recruitment/AddCandidatePage.jsx, not here.
 */
const AdminAddCandidate = () => <AddCandidatePage backTo={ROUTES.ADMIN_RECRUITMENT} />;

export default AdminAddCandidate;
