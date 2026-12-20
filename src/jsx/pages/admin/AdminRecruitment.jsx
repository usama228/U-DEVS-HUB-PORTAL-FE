
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { RecruitmentBoard } from '../../components/common';

import { getRecruitmentCandidates } from '../../../services/RecruitmentService';

import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const AdminRecruitment = () => {
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [retryCount, setRetryCount] = useState(0);

    // Page header
    usePageHeader({
        title: 'Recruitment',
    });

    // Load recruitment candidates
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

    return (
        <>
            {/* Recruitment Board Heading */}

            <div className="d-flex align-items-center justify-content-between mb-3">
                <h5 className="fw-bold mb-0">
                    Recruitment board
                </h5>
            </div>

            {/* Recruitment Board */}

            {loadError ? (
                <div className="card mb-0">
                    <div className="card-body text-center py-5">
                        <p className="mb-3">
                            Recruitment data could not be loaded.
                            Please try again.
                        </p>

                        <button
                            type="button"
                            className="btn btn-gradient btn-sm"
                            onClick={() =>
                                setRetryCount((count) => count + 1)
                            }
                        >
                            Try again
                        </button>
                    </div>
                </div>
            ) : (
                <RecruitmentBoard
                    candidates={candidates}
                    loading={loading}
                />
            )}
        </>
    );
};

export default AdminRecruitment;
