/**
 * InstructorClassesService: the logged-in instructor's own classes.
 * Class data comes from ClassService (never keep a class list here).
 *
 * The backend returns only the logged-in instructor's classes from GET /classes,
 * so the real API needs no filtering. Until then the mock shows one sample
 * instructor's classes.
 *
 * USE_MOCK works like UserService: set it to false when the API is ready.
 */
import { getClasses } from './ClassService';

const USE_MOCK = true;

// Mock only: the demo instructor teaches this instructor's classes.
const MOCK_INSTRUCTOR = 'Sir Ahmed';

/** GET the logged-in instructor's classes */
export async function getInstructorClasses() {
    const classes = await getClasses();
    if (USE_MOCK) {
        return classes.filter((item) => item.instructor === MOCK_INSTRUCTOR);
    }
    return classes;
}
