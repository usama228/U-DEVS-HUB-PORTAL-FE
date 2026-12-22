import { useEffect, useMemo, useState } from 'react';
import { Dropdown } from 'react-bootstrap';
import { toast } from 'react-toastify';

import { DatePickerInput, RecruitmentBoard, SelectInput, StatCard } from '../../components/common';
import { RECRUITMENT_STAGES } from '../../../constants/recruitment';
import { getRecruitmentCandidates } from '../../../services/RecruitmentService';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const STATUS_OPTIONS = RECRUITMENT_STAGES.map((stage) => ({ value: stage.key, label: stage.label }));

// Empty value means "no filter"
const NO_FILTERS = { status: '', from: '', to: '' };

// 'YYYY-MM' of today, to match against 'YYYY-MM-DD' dates
const thisMonth = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
};

// Pipeline totals for the stat cards (always all candidates, not the filtered view)
const getStats = (candidates) => {
    const month = thisMonth();
    const countStatus = (status) => candidates.filter((c) => c.status === status).length;
    return [
        { key: 'total', label: 'Total candidates', value: candidates.length },
        { key: 'interview', label: 'In interview', value: countStatus('interview') },
        { key: 'offered', label: 'Offers pending', value: countStatus('offered') },
        {
            key: 'hired',
            label: 'Hired this month',
            value: candidates.filter((c) => c.status === 'hired' && c.hiredOn?.startsWith(month)).length,
        },
    ];
};

const AdminRecruitment = () => {
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [retryCount, setRetryCount] = useState(0);
    const [search, setSearch] = useState('');
    const [filters, setFilters] = useState(NO_FILTERS);

    usePageHeader({ title: 'Recruitment' });

    useEffect(() => {
        let isActive = true;

        const loadCandidates = async () => {
            setLoading(true);
            setLoadError(false);
            try {
                const data = await getRecruitmentCandidates();
                if (isActive) setCandidates(data);
            } catch {
                if (isActive) {
                    setLoadError(true);
                    toast.error('Could not load recruitment data');
                }
            } finally {
                if (isActive) setLoading(false);
            }
        };

        loadCandidates();
        return () => {
            isActive = false;
        };
    }, [retryCount]);

    const stats = useMemo(() => getStats(candidates), [candidates]);

    const activeFilterCount = Object.values(filters).filter(Boolean).length;

    const setFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

    const resetAll = () => {
        setFilters(NO_FILTERS);
        setSearch('');
    };

    // Dates are 'YYYY-MM-DD' strings, so plain string comparison is in date order
    const filteredCandidates = useMemo(() => {
        const q = search.trim().toLowerCase();
        return candidates.filter(
            (c) =>
                (!filters.status || c.status === filters.status) &&
                (!filters.from || c.appliedOn >= filters.from) &&
                (!filters.to || c.appliedOn <= filters.to) &&
                (!q || `${c.name} ${c.position}`.toLowerCase().includes(q))
        );
    }, [candidates, search, filters]);

    return (
        <>
            {/* Pipeline counts */}
            {!loadError && (
                <div className="row g-3 mb-3">
                    {stats.map((stat) => (
                        <div key={stat.key} className="col-6 col-xl-3">
                            <StatCard value={stat.value} label={stat.label} loading={loading} />
                        </div>
                    ))}
                </div>
            )}

            {/* Toolbar: search on the left, Filters and reset on the right */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <label className="udevs-search">
                    <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                    <input
                        type="search"
                        placeholder="Search name or position"
                        aria-label="Search candidates"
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
                            <Dropdown.Header>Filter candidates</Dropdown.Header>
                            <SelectInput
                                label="All statuses"
                                name="filter-status"
                                value={filters.status}
                                options={STATUS_OPTIONS}
                                onChange={(value) => setFilter('status', value)}
                                isClearable
                            />
                            <span className="text-caption">Applied between</span>
                            <DatePickerInput
                                label="From date"
                                name="filter-from"
                                value={filters.from}
                                maxDate={filters.to}
                                onChange={(value) => setFilter('from', value)}
                            />
                            <DatePickerInput
                                label="To date"
                                name="filter-to"
                                value={filters.to}
                                minDate={filters.from}
                                onChange={(value) => setFilter('to', value)}
                            />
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

            {loadError ? (
                <div className="card mb-0">
                    <div className="card-body text-center py-5">
                        <p className="mb-3">Recruitment data could not be loaded. Please try again.</p>
                        <button
                            type="button"
                            className="btn btn-gradient btn-sm"
                            onClick={() => setRetryCount((count) => count + 1)}
                        >
                            Try again
                        </button>
                    </div>
                </div>
            ) : (
                <RecruitmentBoard candidates={filteredCandidates} loading={loading} />
            )}
        </>
    );
};

export default AdminRecruitment;
