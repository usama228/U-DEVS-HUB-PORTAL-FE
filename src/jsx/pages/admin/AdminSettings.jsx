/**
 * Admin → Settings (opened from the gear icon in the header).
 * The admin can read their profile and login details, edit them, and change the password.
 *
 * Same page pattern as AdminOverview: header → service → state → shared components.
 */
import { useEffect, useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';

import { getMyProfile, updateMyProfile, changeMyPassword } from '../../../services/ProfileService';
import { Avatar, FormField } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROLE_LABELS } from '../../layouts/nav/roleMenus';

const profileSchema = Yup.object({
    name: Yup.string().trim().required('Name is required'),
    email: Yup.string().email('Enter a valid email').required('Email is required'),
    phone: Yup.string().matches(/^[+\d\s-]{7,20}$/, 'Enter a valid phone number').required('Phone is required'),
});

const passwordSchema = Yup.object({
    currentPassword: Yup.string().required('Enter your current password'),
    newPassword: Yup.string()
        .min(8, 'At least 8 characters')
        .matches(/[A-Z]/, 'Add at least one capital letter')
        .matches(/\d/, 'Add at least one number')
        .notOneOf([Yup.ref('currentPassword')], 'New password must be different')
        .required('Enter a new password'),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref('newPassword')], 'Passwords do not match')
        .required('Confirm the new password'),
});

const formatDate = (iso) =>
    iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

/** One label/value row in read mode */
const DetailRow = ({ label, value }) => (
    <div className="d-flex justify-content-between py-2 border-bottom">
        <span className="text-caption">{label}</span>
        <strong>{value}</strong>
    </div>
);

const AdminSettings = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editingProfile, setEditingProfile] = useState(false);
    const [changingPassword, setChangingPassword] = useState(false);
    const [showPasswords, setShowPasswords] = useState(false);

    usePageHeader({ title: 'Settings', subtitle: 'Your profile and login details' });

    useEffect(() => {
        getMyProfile()
            .then(setProfile)
            .catch(() => toast.error('Could not load your profile'))
            .finally(() => setLoading(false));
    }, []);

    const handleProfileSave = async (values, { setSubmitting }) => {
        try {
            setProfile(await updateMyProfile(values));
            setEditingProfile(false);
            toast.success('Profile updated');
        } catch {
            toast.error('Could not update your profile');
        } finally {
            setSubmitting(false);
        }
    };

    const handlePasswordSave = async (values, { setSubmitting, setFieldError, resetForm }) => {
        try {
            setProfile(await changeMyPassword(values));
            resetForm();
            setChangingPassword(false);
            setShowPasswords(false);
            toast.success('Password changed');
        } catch (error) {
            setFieldError('currentPassword', error.message || 'Could not change the password');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="card"><div className="card-body">Loading…</div></div>;
    }
    if (!profile) {
        return <div className="card"><div className="card-body">Profile not available.</div></div>;
    }

    const passwordType = showPasswords ? 'text' : 'password';

    return (
        <div className="row">
            {/* ---------- Profile ---------- */}
            <div className="col-xl-6 mb-4">
                <div className="card card-accent h-100">
                    <div className="card-body">
                        <div className="d-flex align-items-center gap-3 mb-3">
                            <Avatar name={profile.name} />
                            <div className="flex-grow-1">
                                <h3 className="mb-0">{profile.name}</h3>
                                <span className="chip chip-info">{ROLE_LABELS[profile.role] || profile.role}</span>
                            </div>
                            {!editingProfile && (
                                <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => setEditingProfile(true)}>
                                    <i className="fa-solid fa-pen me-1" /> Edit
                                </button>
                            )}
                        </div>

                        {!editingProfile ? (
                            <>
                                <DetailRow label="Full name" value={profile.name} />
                                <DetailRow label="Email" value={profile.email} />
                                <DetailRow label="Phone" value={profile.phone} />
                                <DetailRow label="Role" value={ROLE_LABELS[profile.role] || profile.role} />
                                <DetailRow label="Member since" value={formatDate(profile.joinedOn)} />
                            </>
                        ) : (
                            <Formik
                                initialValues={{ name: profile.name, email: profile.email, phone: profile.phone }}
                                validationSchema={profileSchema}
                                onSubmit={handleProfileSave}
                            >
                                {({ isSubmitting }) => (
                                    <Form noValidate>
                                        <FormField name="name" label="Full name" />
                                        <FormField name="email" label="Email" type="email" />
                                        <FormField name="phone" label="Phone" type="tel" />
                                        <div className="d-flex gap-2 justify-content-end">
                                            <button type="button" className="btn btn-outline-primary" onClick={() => setEditingProfile(false)}>
                                                Cancel
                                            </button>
                                            <button type="submit" className="btn btn-gradient" disabled={isSubmitting}>
                                                {isSubmitting ? 'Saving…' : 'Save changes'}
                                            </button>
                                        </div>
                                    </Form>
                                )}
                            </Formik>
                        )}
                    </div>
                </div>
            </div>

            {/* ---------- Login & security ---------- */}
            <div className="col-xl-6 mb-4">
                <div className="card h-100">
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h3 className="mb-0">Login &amp; security</h3>
                            {!changingPassword && (
                                <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => setChangingPassword(true)}>
                                    <i className="fa-solid fa-key me-1" /> Change password
                                </button>
                            )}
                        </div>

                        {!changingPassword ? (
                            <>
                                <DetailRow label="Login email" value={profile.email} />
                                <DetailRow label="Password" value="••••••••" />
                                <DetailRow label="Password last changed" value={formatDate(profile.passwordChangedOn)} />
                                <p className="text-caption mt-3 mb-0">
                                    For security, your password is never shown. Use “Change password” to set a new one.
                                </p>
                            </>
                        ) : (
                            <Formik
                                initialValues={{ currentPassword: '', newPassword: '', confirmPassword: '' }}
                                validationSchema={passwordSchema}
                                onSubmit={handlePasswordSave}
                            >
                                {({ isSubmitting }) => (
                                    <Form noValidate>
                                        <FormField name="currentPassword" label="Current password" type={passwordType} autoComplete="current-password" />
                                        <FormField name="newPassword" label="New password" type={passwordType} autoComplete="new-password" />
                                        <FormField name="confirmPassword" label="Confirm new password" type={passwordType} autoComplete="new-password" />
                                        <p className="text-caption">At least 8 characters, with one capital letter and one number.</p>
                                        <div className="form-check mb-3">
                                            <input
                                                id="showPasswords"
                                                type="checkbox"
                                                className="form-check-input"
                                                checked={showPasswords}
                                                onChange={(e) => setShowPasswords(e.target.checked)}
                                            />
                                            <label className="form-check-label" htmlFor="showPasswords">Show passwords</label>
                                        </div>
                                        <div className="d-flex gap-2 justify-content-end">
                                            <button
                                                type="button"
                                                className="btn btn-outline-primary"
                                                onClick={() => { setChangingPassword(false); setShowPasswords(false); }}
                                            >
                                                Cancel
                                            </button>
                                            <button type="submit" className="btn btn-gradient" disabled={isSubmitting}>
                                                {isSubmitting ? 'Saving…' : 'Update password'}
                                            </button>
                                        </div>
                                    </Form>
                                )}
                            </Formik>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
