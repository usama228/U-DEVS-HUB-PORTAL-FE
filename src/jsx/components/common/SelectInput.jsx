
const SelectInput = ({
    label,
    name,
    value,
    options = [],
    onChange,
    disabled = false,
}) => {
    return (
        <div className="attendance-filter">
            <label className="form-label" htmlFor={name}>
                {label}
            </label>

            <select
                id={name}
                name={name}
className="form-select bg-transparent"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                disabled={disabled}
            >
                {options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                    >
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default SelectInput;
