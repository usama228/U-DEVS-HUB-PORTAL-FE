import { useMemo, useState } from 'react';
import { Dropdown } from 'react-bootstrap';

import { Avatar, DataTable, SelectInput, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

// Static data until the API is ready (matches the design)
const STUDENTS = [
    { id: 1, name: 'Ayesha Khan', classCode: 'FS-01', phone: '0324 9351851', attendance: 92, status: 'approved' },
    { id: 2, name: 'Ali Raza', classCode: 'FS-01', phone: '0333 7654321', attendance: 81, status: 'approved' },
    { id: 3, name: 'Hira Noor', classCode: 'FS-01', phone: '0345 1112223', attendance: 74, status: 'approved' },
    { id: 4, name: 'Zain Ahmed', classCode: 'FS-02', phone: '0300 9998887', attendance: 95, status: 'approved' },
];

// Filters in the Filters menu. To add one, add an entry here (key = the field on the student).
// An empty value means "all", so the label shows inside the box.
const FILTERS = [
    {
        key: 'classCode',
        label: 'All classes',
        options: [
            { value: 'FS-01', label: 'FS-01' },
            { value: 'FS-02', label: 'FS-02' },
        ],
    },
    {
        key: 'status',
        label: 'All statuses',
        options: [
            { value: 'approved', label: 'Approved' },
            { value: 'pending', label: 'Pending' },
            { value: 'rejected', label: 'Rejected' },
        ],
    },
];

const NO_FILTERS = FILTERS.reduce((all, f) => ({ ...all, [f.key]: '' }), {});

const columns = [
    {
        key: 'name',
        title: 'Student',
        render: (s) => (
            <div className="d-flex align-items-center gap-2">
                <Avatar name={s.name} size="sm" />
                <strong>{s.name}</strong>
            </div>
        ),
    },
    { key: 'classCode', title: 'Class' },
    { key: 'phone', title: 'Phone' },
    { key: 'attendance', title: 'Attendance', render: (s) => `${s.attendance}%` },
    { key: 'status', title: 'Status', render: (s) => <StatusChip status={s.status} /> },
];

/** Instructor → My students  (/instructor/students) */
const InstructorStudents = () => {
    const [search, setSearch] = useState('');
    const [filters, setFilters] = useState(NO_FILTERS);

    usePageHeader({ title: 'My students' });

    const activeFilterCount = Object.values(filters).filter(Boolean).length;

    const setFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

    const resetAll = () => {
        setFilters(NO_FILTERS);
        setSearch('');
    };

    const filteredStudents = useMemo(() => {
        const q = search.trim().toLowerCase();
        return STUDENTS.filter(
            (s) =>
                FILTERS.every((f) => !filters[f.key] || s[f.key] === filters[f.key]) &&
                (!q || `${s.name} ${s.classCode} ${s.phone}`.toLowerCase().includes(q))
        );
    }, [search, filters]);

    return (
        <>
            {/* Toolbar: search on the left, Filters and reset on the right */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <label className="udevs-search">
                    <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                    <input
                        type="search"
                        placeholder="Search name, class or phone"
                        aria-label="Search students"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </label>

                <div className="udevs-toolbar">
                    <Dropdown align="end" autoClose="outside">
                        <Dropdown.Toggle as="button" type="button" className="udevs-tool-btn">
                            <i className="fa-solid fa-sliders" aria-hidden="true" />
                            Filters
                            {activeFilterCount > 0 && <span className="udevs-tool-badge">{activeFilterCount}</span>}
                        </Dropdown.Toggle>
                        <Dropdown.Menu className="udevs-tool-menu udevs-filter-panel">
                            <Dropdown.Header>Filter students</Dropdown.Header>
                            {FILTERS.map((f) => (
                                <SelectInput
                                    key={f.key}
                                    label={f.label}
                                    name={`filter-${f.key}`}
                                    value={filters[f.key]}
                                    options={f.options}
                                    onChange={(value) => setFilter(f.key, value)}
                                    isClearable
                                />
                            ))}
                            <button
                                type="button"
                                className="btn btn-link btn-sm p-0 align-self-start"
                                disabled={activeFilterCount === 0}
                                onClick={() => setFilters(NO_FILTERS)}
                            >
                                Clear filters
                            </button>
                        </Dropdown.Menu>
                    </Dropdown>

                    <button
                        type="button"
                        className="udevs-tool-btn is-icon"
                        title="Reset search and filters"
                        aria-label="Reset search and filters"
                        onClick={resetAll}
                    >
                        <i className="fa-solid fa-rotate-left" aria-hidden="true" />
                    </button>
                </div>
            </div>

            {/* Students table */}
            <div className="card">
                <div className="card-body">
                    <DataTable
                        columns={columns}
                        rows={filteredStudents}
                        pageSize={10}
                        emptyText="No students match your search or filters."
                    />
                </div>
            </div>
        </>
    );
};

export default InstructorStudents;
