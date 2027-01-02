import { useCallback, useEffect, useMemo, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { toast } from 'react-toastify';

import { getUsers } from '../../../services/UserService';
import { Avatar, DataTable, FilterTabs, RoleChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

/**
 * HR → People  (/hr/people)
 * Design: "HR can view registered people and their documents, but cannot edit accounts."
 * View only: no Add / Edit / Delete / status change here (that is Admin → Users).
 */

// People = instructors and students (design: All 138 = Instructors 9 + Students 129)
const PEOPLE_ROLES = ['instructor', 'student'];

// Files uploaded on Add user. The backend returns their links in user.documents.
const DOCUMENTS = [
    { key: 'photo', label: 'Photo' },
    { key: 'cnicFront', label: 'CNIC front' },
    { key: 'cnicBack', label: 'CNIC back' },
];

const orDash = (value) => (value && value !== '—' ? value : '—');

const formatDate = (date) => {
    const d = new Date(date);
    return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

const HrPeople = () => {
    const [people, setPeople] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [tab, setTab] = useState('all');
    const [search, setSearch] = useState('');
    const [viewPerson, setViewPerson] = useState(null); // person shown in the View panel

    usePageHeader({ title: 'People' });

    const loadPeople = useCallback(() => {
        setLoading(true);
        setError(false);
        getUsers()
            .then((users) => setPeople(users.filter((u) => PEOPLE_ROLES.includes(u.role))))
            .catch(() => {
                setError(true);
                toast.error('Could not load people');
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        loadPeople();
    }, [loadPeople]);

    const tabs = useMemo(() => {
        const count = (role) => people.filter((p) => p.role === role).length;
        return [
            { value: 'all', label: 'All', count: loading ? undefined : people.length },
            { value: 'instructor', label: 'Instructors', count: loading ? undefined : count('instructor') },
            { value: 'student', label: 'Students', count: loading ? undefined : count('student') },
        ];
    }, [people, loading]);

    const filteredPeople = useMemo(() => {
        const q = search.trim().toLowerCase();
        return people.filter(
            (p) =>
                (tab === 'all' || p.role === tab) &&
                (!q || `${p.name} ${p.email} ${p.phone}`.toLowerCase().includes(q))
        );
    }, [people, tab, search]);

    const columns = [
        {
            key: 'name',
            title: 'Name',
            render: (p) => (
                <div className="d-flex align-items-center gap-2">
                    <Avatar name={p.name} size="sm" />
                    <strong>{p.name}</strong>
                </div>
            ),
        },
        { key: 'role', title: 'Role', render: (p) => <RoleChip role={p.role} /> },
        { key: 'email', title: 'Email' },
        { key: 'phone', title: 'Phone', render: (p) => orDash(p.phone) },
        {
            key: 'linkedin',
            title: 'LinkedIn',
            render: (p) =>
                p.linkedin ? (
                    <a href={p.linkedin} target="_blank" rel="noopener noreferrer">
                        Open
                    </a>
                ) : (
                    '—'
                ),
        },
        {
            key: 'documents',
            title: 'Documents',
            render: (p) => (
                <button
                    type="button"
                    className="btn btn-outline-primary btn-sm"
                    aria-label={`View ${p.name}'s details and documents`}
                    onClick={() => setViewPerson(p)}
                >
                    View
                </button>
            ),
        },
    ];

    return (
        <>
            {/* Toolbar: role tabs on the left, search on the right */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <FilterTabs tabs={tabs} value={tab} onChange={setTab} />

                <label className="udevs-search">
                    <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                    <input
                        type="search"
                        placeholder="Search name, email or phone"
                        aria-label="Search people"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </label>
            </div>

            {/* People table */}
            <div className="card">
                <div className="card-body">
                    {error ? (
                        <div className="text-center py-4">
                            <p className="mb-3">People could not be loaded. Check your connection and try again.</p>
                            <button type="button" className="btn btn-gradient btn-sm" onClick={loadPeople}>
                                Try again
                            </button>
                        </div>
                    ) : (
                        <DataTable
                            columns={columns}
                            rows={filteredPeople}
                            loading={loading}
                            pageSize={10}
                            emptyText="No people match your search."
                        />
                    )}
                </div>
            </div>

            {/* View panel: details and documents, no editing */}
            <Modal show={Boolean(viewPerson)} onHide={() => setViewPerson(null)} centered>
                {viewPerson && (
                    <>
                        <Modal.Header closeButton>
                            <div className="d-flex align-items-center gap-3">
                                <Avatar name={viewPerson.name} />
                                <div>
                                    <Modal.Title as="h3" className="mb-1">
                                        {viewPerson.name}
                                    </Modal.Title>
                                    <RoleChip role={viewPerson.role} />
                                </div>
                            </div>
                        </Modal.Header>
                        <Modal.Body>
                            {[
                                ['Email', viewPerson.email],
                                ['Phone', viewPerson.phone],
                                ['Course', viewPerson.course],
                                ['Guardian', viewPerson.guardian],
                                ['CNIC', viewPerson.cnic],
                                ['Joined', formatDate(viewPerson.createdAt)],
                            ].map(([label, value]) => (
                                <div key={label} className="d-flex justify-content-between gap-3 py-2 border-bottom">
                                    <span className="text-caption">{label}</span>
                                    <strong className="text-end text-break">{orDash(value)}</strong>
                                </div>
                            ))}

                            <h6 className="mt-4 mb-2">Documents</h6>
                            {DOCUMENTS.map((doc) => {
                                const url = viewPerson.documents?.[doc.key];
                                return (
                                    <div key={doc.key} className="d-flex justify-content-between gap-3 py-2 border-bottom">
                                        <span className="text-caption">{doc.label}</span>
                                        {url ? (
                                            <a href={url} target="_blank" rel="noopener noreferrer">
                                                Open
                                            </a>
                                        ) : (
                                            <span className="text-caption">Not uploaded</span>
                                        )}
                                    </div>
                                );
                            })}
                        </Modal.Body>
                        <Modal.Footer>
                            <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => setViewPerson(null)}>
                                Close
                            </button>
                        </Modal.Footer>
                    </>
                )}
            </Modal>
        </>
    );
};

export default HrPeople;
