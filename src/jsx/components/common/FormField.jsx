import { useField } from 'formik';

/**
 * Labelled input from the UI kit (slide 2: small cyan label inside the box).
 * Works inside a Formik <Form>: it reads value, change and error by `name`.
 *
 * Usage:
 *   <FormField name="email" label="Email" type="email" placeholder="you@udevs.company" />
 *   <FormField name="role" label="Role" as="select">
 *     <option value="student">Student</option>
 *   </FormField>
 */
const FormField = ({ label, as = 'input', children, ...props }) => {
    const [field, meta] = useField(props.name);
    const hasError = meta.touched && meta.error;
    const Control = as;

    return (
        <div className="mb-3">
            <div className={`field-box ${hasError ? 'border-danger' : ''}`}>
                <label className="field-label" htmlFor={props.name}>{label}</label>
                <Control
                    id={props.name}
                    className={as === 'select' ? 'form-select' : 'form-control'}
                    {...field}
                    {...props}
                >
                    {children}
                </Control>
            </div>
            {hasError && <small className="text-danger">{meta.error}</small>}
        </div>
    );
};

export default FormField;
