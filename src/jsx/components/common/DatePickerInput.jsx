
const DatePickerInput = ({
    label,
    name,
    value,
    onChange,
    disabled = false,
}) => {
    return (
        <div className="attendance-filter">
            <label className="form-label" htmlFor={name}>
                {label}
            </label>

            <input
                id={name}
                name={name}
                type="date"
                className="form-control"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                disabled={disabled}
            />
        </div>
    );
};

export default DatePickerInput;
