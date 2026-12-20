
const RECRUITMENT_STAGES = [
    { key: 'applied', label: 'Applied' },
    { key: 'screening', label: 'Screening' },
    { key: 'interview', label: 'Interview' },
    { key: 'offered', label: 'Offered' },
    { key: 'hired', label: 'Hired' },
];

const RecruitmentBoard = ({ candidates = [], loading = false }) => {
    return (
        <div className="row g-3">
            {RECRUITMENT_STAGES.map((stage) => {
                const stageCandidates = candidates.filter(
                    (candidate) => candidate.status === stage.key
                );

                return (
                    <div
                        className="col-12 col-sm-6 col-lg"
                        key={stage.key}
                    >
                        <div className="recruitment-stage-column h-100">
                            <div className="d-flex align-items-center gap-1 mb-3">
                                <h6 className="fw-bold mb-0">
                                    {stage.label}
                                </h6>

                                <span className="small fw-medium">
                                    {loading ? '...' : stageCandidates.length}
                                </span>
                            </div>

                            <div className="d-flex flex-column gap-2">
                                {loading ? (
                                    <div className="recruitment-candidate-card">
                                        <div className="placeholder-glow">
                                            <span className="placeholder col-8" />
                                            <span className="placeholder col-6 mt-2" />
                                        </div>
                                    </div>
                                ) : stageCandidates.length > 0 ? (
                                    stageCandidates.map((candidate) => (
                                        <div
                                            className="recruitment-candidate-card"
                                            key={candidate.id}
                                        >
                                            <h6 className="fw-bold mb-1">
                                                {candidate.name}
                                            </h6>

                                            <p className="small mb-0">
                                                {candidate.position}
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="small text-center py-3 mb-0">
                                        No candidates
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default RecruitmentBoard;
