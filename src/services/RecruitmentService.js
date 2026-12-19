const USE_MOCK = true;

const MOCK_CANDIDATES = [
    {
        id: 1,
        name: 'Sana Rehman',
        position: 'Instructor, Web',
        status: 'applied',
    },
    {
        id: 2,
        name: 'Bilal Shah',
        position: 'Graphic Designer',
        status: 'applied',
    },
    {
        id: 3,
        name: 'Noor Fatima',
        position: 'Content Creator',
        status: 'applied',
    },
    {
        id: 4,
        name: 'Hamza Ali',
        position: 'Content Creator',
        status: 'screening',
    },
    {
        id: 5,
        name: 'Maryam Iqbal',
        position: 'Instructor, React',
        status: 'interview',
    },
    {
        id: 6,
        name: 'Usman Tariq',
        position: 'Ecommerce Trainer',
        status: 'interview',
    },
    {
        id: 7,
        name: 'Daniyal Khan',
        position: 'Instructor, Node',
        status: 'offered',
    },
    {
        id: 8,
        name: 'Areeba Khan',
        position: 'Instructor, Design',
        status: 'hired',
    },
];

export const getRecruitmentCandidates = async () => {
    if (USE_MOCK) {
        return MOCK_CANDIDATES;
    }

    // Add API integration here.
    return [];
};