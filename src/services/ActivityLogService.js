const USE_MOCK = true;

const MOCK_ACTIVITY_LOGS = [
    {
        id: 1,
        by: 'UDevs HR',
        action: 'Moved Maryam Iqbal to Interview',
        when: '2 min ago',
    },
    {
        id: 2,
        by: 'UDevs HR',
        action: 'Added candidate Sana Rehman',
        when: '1 hr ago',
    },
    {
        id: 3,
        by: 'Usama',
        action: 'Created class FS-02',
        when: 'Yesterday',
    },
    {
        id: 4,
        by: 'UDevs HR',
        action: 'Updated candidate Hamza Ali',
        when: 'Yesterday',
    },
    {
        id: 5,
        by: 'Usama',
        action: 'Approved 6 enrollments',
        when: '2 days ago',
    },
];

export const getActivityLogs = async () => {
    if (USE_MOCK) {
        return MOCK_ACTIVITY_LOGS;
    }

    // Add API integration here.
    return [];
};