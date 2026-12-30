import { useEffect, useState } from 'react';
import { RoleChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { getUserById } from '../../../services/UserService';

const PROFILE_USER_ID = 1;

const DETAIL_FIELDS = [
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'guardian', label: 'Guardian phone' },
    { key: 'linkedin', label: 'LinkedIn', link: true },
    { key: 'cnic', label: 'CNIC' },
];

const getLinkedInLabel = (url) => url.replace(/^https?:\/\//, '');

const StudentProfile = () => {
    usePageHeader({ actions: <RoleChip role="student" /> }, []);

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let ignore = false;
        getUserById(PROFILE_USER_ID)
            .then((result) => {
                if (!ignore) setProfile(result);
            })
            .catch(() => {
                if (!ignore) setError(true);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });
        return () => {
            ignore = true;
        };
    }, [attempt]);

    const retry = () => {
        setError(false);
        setLoading(true);
        setAttempt((value) => value + 1);
    };

    if (loading) {
        return (
            <div className="card">
                <div className="card-body">
                    <p className="text-caption mb-0">Loading your profile...</p>
                </div>
            </div>
        );
    }

    if (error || !profile) {
        return (
            <div className="card">
                <div className="card-body text-center">
                    <p className="text-danger">Could not load your profile. Please try again.</p>
                    <button type="button" className="btn btn-gradient btn-sm" onClick={retry}>
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="student-profile">
            <section className="card student-profile__identity" aria-label="Student profile">
                <div className="card-body">
                    <span className="avatar udevs-avatar student-profile__avatar" aria-hidden="true" />
                    <h2>{profile.name}</h2>
                    <p>{profile.role}</p>
                    <span className="chip chip-success">Active</span>
                </div>
            </section>

            <section className="card student-profile__details" aria-labelledby="student-profile-details-heading">
                <div className="card-body">
                    <h2 id="student-profile-details-heading">Personal details</h2>
                    <dl className="student-profile__fields">
                        {DETAIL_FIELDS.map(({ key, label, link }) => {
                            const value = profile[key] || '—';
                            return (
                                <div className="student-profile__field" key={key}>
                                    <dt>{label}</dt>
                                    <dd>
                                        {link && profile[key] ? (
                                            <a href={profile[key]} target="_blank" rel="noopener noreferrer">
                                                {getLinkedInLabel(profile[key])}
                                            </a>
                                        ) : (
                                            value
                                        )}
                                    </dd>
                                </div>
                            );
                        })}
                    </dl>

                    <h2 className="student-profile__documents-heading">Documents</h2>
                    <div className="student-profile__documents">
                        <div className="student-profile__document">CNIC front</div>
                        <div className="student-profile__document">CNIC back</div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default StudentProfile;
