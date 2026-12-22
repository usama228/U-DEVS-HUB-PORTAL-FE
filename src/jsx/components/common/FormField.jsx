import { Children, isValidElement } from 'react';
import { useField } from 'formik';

import SelectInput from './SelectInput';

/**
 * Labelled input from the UI kit (slide 2: small cyan label inside the box).
 * Works inside a Formik <Form>: it reads value, change and error by `name`.
 * `required` adds a * to the label (the Yup schema does the actual check).
 *
 * Usage:
 *   <FormField name="email" label="Email" type="email" placeholder="you@udevs.company" required />
 *   <FormField name="role" label="Role" as="select">
 *     <option value="">Choose a role</option>   (optional: value "" becomes the placeholder)
 *     <option value="student">Student</option>
 *   </FormField>
 * as="select" draws the themed SelectInput (not the browser's own dropdown).
 */
const optionsFrom = (children) =>
    Children.toArray(children)
        .filter(isValidElement)
        .map((option) => ({
            value: option.props.value ?? '',
            label: option.props.children,
            isDisabled: Boolean(option.props.disabled),
        }));

const FormField = ({ label, as = 'input', required = false, children, ...props }) => {
    const [field, meta, helpers] = useField(props.name);
    const hasError = meta.touched && meta.error;

    const renderControl = () => {
        if (as === 'select') {
            const all = optionsFrom(children);
            const placeholder = all.find((o) => o.value === '')?.label || 'Select';
            return (
                <SelectInput
                    bare
                    name={props.name}
                    label={label}
                    placeholder={placeholder}
                    value={field.value}
                    options={all.filter((o) => o.value !== '')}
                    onChange={(value) => helpers.setValue(value)}
                    onBlur={() => helpers.setTouched(true)}
                    disabled={props.disabled}
                />
            );
        }
        const Control = as;
        return <Control id={props.name} className="form-control" {...field} {...props} />;
    };

    return (
        <div className="mb-3">
            <div className={`field-box ${hasError ? 'border-danger' : ''}`}>
                <label className="field-label" htmlFor={props.name}>
                    {label}
                    {required && <span className="field-required" aria-hidden="true"> *</span>}
                </label>
                {renderControl()}
            </div>
            {hasError && <small className="text-danger">{meta.error}</small>}
        </div>
    );
};

export default FormField;
