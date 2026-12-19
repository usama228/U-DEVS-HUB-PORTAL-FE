import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';

import { getRecruitmentCandidates } from '../../../services/RecruitmentService';

import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const RECRUITMENT_STAGES = [
    {
        key: 'applied',
        label: 'Applied',
    },
    {
        key: 'screening',
        label: 'Screening',
    },
    {
        key: 'interview',
        label: 'Interview',
    },
    {
        key: 'offered',
        label: 'Offered',
    },
    {
        key: 'hired',
        label: 'Hired',
    },
];

const AdminRecruitment = () => {
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [retryCount, setRetryCount] = useState(0);

    usePageHeader({
        title: 'Recruitment',
    });

    useEffect(() => {
        let isActive = true;

        const loadCandidates = async () => {
            setLoading(true);
            setLoadError(false);

            try {
                const data = await getRecruitmentCandidates();

                if (isActive) {
                    setCandidates(data);
                }
            } catch {
                if (isActive) {
                    setLoadError(true);
                    toast.error('Could not load recruitment data');
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        loadCandidates();

        return () => {
            isActive = false;
        };
    }, [retryCount]);

    const groupedCandidates = useMemo(() => {
        return RECRUITMENT_STAGES.map((stage) => ({
            ...stage,
            candidates: candidates.filter(
                (candidate) => candidate.status === stage.key
            ),
        }));
    }, [candidates]);

    return (
        <>
            {loadError ? (
                <div className="card">
                    <div className="card-body text-center py-5">
                        <p className="mb-3">
                            Recruitment data could not be loaded.
                        </p>

                        <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() =>
                                setRetryCount((count) => count + 1)
                            }
                        >
                            Try again
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                        <h5 className="fw-bold mb-0">
                            Recruitment Board
                        </h5>
                    </div>

                    <div className="row g-3">
                        {groupedCandidates.map((stage) => (
                            <div
                                className="col-12 col-sm-6 col-lg"
                                key={stage.key}
                            >
<div className="h-100 recruitment-stage-column">
                                        {/* Stage Heading */}

                                    <div className="d-flex align-items-center gap-1 mb-3 px-1 pt-1">
                                        <h6 className="fw-bold mb-0">
                                            {stage.label}
                                        </h6>

                                        <span className="small fw-medium">
                                            {loading
                                                ? '...'
                                                : stage.candidates.length}
                                        </span>
                                    </div>

                                    {/* Candidate Cards */}

                                    <div className="d-flex flex-column gap-2">
                                        {loading ? (
                                            <div className="card border-0 shadow-sm">
                                                <div className="card-body">
                                                    <div className="placeholder-glow">
                                                        <span className="placeholder col-8" />
                                                        <span className="placeholder col-6 mt-2" />
                                                    </div>
                                                </div>
                                            </div>
                                        ) : stage.candidates.length > 0 ? (
                                            stage.candidates.map(
                                                (candidate) => (
                                                    <div
                                                        className="card border-0 border-start border-4 border-info shadow-sm rounded-4"
                                                        key={candidate.id}
                                                    >
                                                        <div className="card-body p-3">
                                                            <h6 className="fw-bold mb-1">
                                                                {candidate.name}
                                                            </h6>

                                                            <p className="text-muted small mb-0">
                                                                {candidate.position}
                                                            </p>
                                                        </div>
                                                    </div>
                                                )
                                            )
                                        ) : (
                                            <p className="text-muted small text-center py-3 mb-0">
                                                No candidates
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </>
    );
};

export default AdminRecruitment;