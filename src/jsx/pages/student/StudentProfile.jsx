/**
 * Student → Profile  (/student/profile)
 * Read-only: the logged-in user's card, personal details and documents.
 * Instructor → Profile shows this same page with role="instructor".
 */
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

import { getMyRoleProfile } from '../../../services/ProfileService';
import { Avatar, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROLE_LABELS, ROLES } from '../../layouts/nav/roleMenus';

const DOCUMENTS = ['CNIC front', 'CNIC back'];

/** One label/value row */
const DetailRow = ({ label, children }) => (
    <div className="d-flex justify-content-between gap-3 py-2 border-bottom">
        <span className="flex-shrink-0">{label}</span>
        <span className="text-black text-end text-break">{children || '—'}</span>
    </div>
);

const StudentProfile = ({ role = ROLES.STUDENT }) => {
    const email = useSelector((state) => state.auth.auth.email);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    usePageHeader({ title: 'Profile' });

    useEffect(() => {
        let ignore = false;
        setLoading(true);
        getMyRoleProfile(email, role)
            .then((data) => !ignore && setProfile(data))
            .catch(() => !ignore && toast.error('Could not load your profile'))
            .finally(() => !ignore && setLoading(false));
        return () => {
            ignore = true;
        };
    }, [email, role]);

    if (loading) {
        return <div className="card"><div className="card-body">Loading…</div></div>;
    }
    if (!profile) {
        return <div className="card"><div className="card-body">Profile not available.</div></div>;
    }

    // Saved with or without https://, so show it without and link with it
    const linkedin = (profile.linkedin || '').replace(/^https?:\/\//i, '');

    return (
        <div className="row gy-4">
            {/* ---------- Profile card ---------- */}
            <div className="col-lg-4 col-xl-3">
                <div className="card h-100 mb-0">
                    <div className="card-body profile-summary">
                        <Avatar name={profile.name} src={profile.photo} />
                        <h3>{profile.name}</h3>
                        <p>{ROLE_LABELS[profile.role] || profile.role}</p>
                        <div className="text-capitalize">
                            <StatusChip status={profile.status} />
                        </div>
                    </div>
                </div>
            </div>

            {/* ---------- Personal details and documents ---------- */}
            <div className="col-lg-8 col-xl-9">
                <div className="card h-100 mb-0">
                    <div className="card-body">
                        <h3>Personal details</h3>
                        <DetailRow label="Email">{profile.email}</DetailRow>
                        <DetailRow label="Phone">{profile.phone}</DetailRow>
                        {role === ROLES.STUDENT && <DetailRow label="Guardian phone">{profile.guardian}</DetailRow>}
                        <DetailRow label="LinkedIn">
                            {linkedin && (
                                <a className="text-black" href={`https://${linkedin}`} target="_blank" rel="noopener noreferrer">
                                    {linkedin}
                                </a>
                            )}
                        </DetailRow>
                        <DetailRow label="CNIC">{profile.cnic}</DetailRow>

                        <h3 className="mt-4">Documents</h3>
                        <div className="row g-3">
                            {DOCUMENTS.map((label) => (
                                <div key={label} className="col-sm-6">
                                    <div className="panel-dashed fw-normal">{label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;
