import { useField } from 'formik';

import { SelectInput } from '../common';

/**
 * Formik wrapper around the themed SelectInput, with the same field-box
 * layout and error message as FormField.
 *
 * Usage: <SelectField name="mode" label="Mode" options={MODE_OPTIONS} />
 */
const SelectField = ({ name, label, options, placeholder }) => {
    const [field, meta, helpers] = useField(name);
    const hasError = meta.touched && meta.error;

    return (
        <div className="mb-3">
            <div className={`field-box ${hasError ? 'border-danger' : ''}`}>
                <label className="field-label" htmlFor={name}>{label}</label>
                <SelectInput
                    bare
                    name={name}
                    label={label}
                    placeholder={placeholder || label}
                    value={field.value}
                    options={options}
                    onChange={(value) => helpers.setValue(value)}
                    onBlur={() => helpers.setTouched(true)}
                />
            </div>
            {hasError && <small className="text-danger">{meta.error}</small>}
        </div>
    );
};

export default SelectField;
