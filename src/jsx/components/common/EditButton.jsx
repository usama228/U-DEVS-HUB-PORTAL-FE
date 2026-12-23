
const EditButton = ({
    onClick,
    disabled = false,
    label = 'Edit',
}) => {
    return (
        <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={onClick}
            disabled={disabled}
        >
            {label === 'Edit' ? (
                <i className="bi bi-pencil-square me-1" aria-hidden="true" />
            ) : (
                <i className="bi bi-check2 me-1" aria-hidden="true" />
            )}

            {label}
        </button>
    );
};

export default EditButton;
