import Select from 'react-select';

/**
 * Themed dropdown for filters and forms (no Formik needed).
 * The label is shown inside the box as the placeholder, not above it.
 * Styling: .udevs-select in _udevs-inputs.scss (theme colours only).
 *
 * Usage:
 *   <SelectInput
 *       label="Select class"
 *       name="classCode"
 *       value={classCode}
 *       options={[{ value: 'FS-01', label: 'FS-01 Full Stack' }]}
 *       onChange={setClassCode}
 *   />
 *   size="sm" gives the compact toolbar version (38px high, 190px wide).
 *   bare draws no box of its own (FormField puts it inside its field box).
 */
const SelectInput = ({
    label,
    name,
    value,
    options = [],
    onChange,
    onBlur,
    placeholder,
    disabled = false,
    isClearable = false,
    size,
    bare = false,
}) => {
    const selected = options.find((option) => String(option.value) === String(value)) || null;
    const classes = ['udevs-select', size === 'sm' && 'is-sm', bare && 'is-bare'].filter(Boolean).join(' ');

    return (
        <Select
            inputId={name}
            name={name}
            aria-label={label}
            placeholder={placeholder || label}
            options={options}
            value={selected}
            onChange={(option) => onChange(option ? option.value : '')}
            onBlur={onBlur}
            isDisabled={disabled}
            isClearable={isClearable}
            isSearchable={false}
            unstyled
            className={classes}
            classNamePrefix="udevs-select"
        />
    );
};

export default SelectInput;
