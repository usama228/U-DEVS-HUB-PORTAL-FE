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
 */
const SelectInput = ({
    label,
    name,
    value,
    options = [],
    onChange,
    disabled = false,
    isClearable = false,
    size,
}) => {
    const selected = options.find((option) => option.value === value) || null;

    return (
        <Select
            inputId={name}
            name={name}
            aria-label={label}
            placeholder={label}
            options={options}
            value={selected}
            onChange={(option) => onChange(option ? option.value : '')}
            isDisabled={disabled}
            isClearable={isClearable}
            isSearchable={false}
            unstyled
            className={`udevs-select ${size === 'sm' ? 'is-sm' : ''}`}
            classNamePrefix="udevs-select"
        />
    );
};

export default SelectInput;
