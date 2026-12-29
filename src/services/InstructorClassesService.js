import { getClasses } from './ClassService';

const normalizeName = (name = '') =>
    String(name)
        .trim()
        .toLowerCase()
        .replace(/^(sir|mr|mrs|ms)\s+/i, '');

export const getInstructorClasses = async (instructorName) => {
    const classes = await getClasses();
    if (!instructorName) return [];

    const normalizedInstructor = normalizeName(instructorName);
    return classes.filter(
        (item) => normalizeName(item.instructor) === normalizedInstructor,
    );
};
