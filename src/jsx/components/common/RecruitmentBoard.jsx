import { useState } from 'react';

import { RECRUITMENT_STAGES } from '../../../constants/recruitment';
import StatusMenu from './StatusMenu';

const STAGE_KEYS = RECRUITMENT_STAGES.map((stage) => stage.key);

/**
 * Recruitment board: one column per stage (RECRUITMENT_STAGES), one card per candidate.
 *
 * Pass `onMoveStage(candidate, stageKey)` to let users move candidates:
 * drag a card to another column, or pick the stage from the chip on the card
 * (the chip also works on phones, where dragging does not). It may return a Promise.
 * Without `onMoveStage` the board is read-only.
 *
 * Usage:
 *   <RecruitmentBoard candidates={candidates} loading={loading} onMoveStage={moveStage} />
 */
const RecruitmentBoard = ({ candidates = [], loading = false, onMoveStage }) => {
    const [dropStage, setDropStage] = useState(null); // column under the dragged card

    const canMove = Boolean(onMoveStage);

    const handleDrop = (event, stageKey) => {
        event.preventDefault();
        setDropStage(null);
        const id = event.dataTransfer.getData('text/plain');
        const candidate = candidates.find((c) => String(c.id) === id);
        if (candidate && candidate.status !== stageKey) onMoveStage(candidate, stageKey);
    };

    const dropProps = (stageKey) =>
        canMove
            ? {
                  onDragOver: (event) => {
                      event.preventDefault();
                      setDropStage(stageKey);
                  },
                  onDragLeave: () => setDropStage(null),
                  onDrop: (event) => handleDrop(event, stageKey),
              }
            : {};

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
                        <div
                            className={`recruitment-stage-column h-100 ${dropStage === stage.key ? 'is-drop-target' : ''}`}
                            {...dropProps(stage.key)}
                        >
                            <div className="d-flex align-items-center gap-1 mb-3">
                                <h6 className="mb-0">
                                    {stage.label}
                                </h6>

                                <span className="text-caption">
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
                                            draggable={canMove}
                                            onDragStart={(event) =>
                                                event.dataTransfer.setData('text/plain', String(candidate.id))
                                            }
                                        >
                                            <h6>
                                                {candidate.name}
                                            </h6>

                                            <p>
                                                {candidate.position}
                                            </p>

                                            {canMove && (
                                                <div className="mt-2">
                                                    <StatusMenu
                                                        status={candidate.status}
                                                        options={STAGE_KEYS}
                                                        onChange={(stageKey) => onMoveStage(candidate, stageKey)}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-caption text-center py-3 mb-0">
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
