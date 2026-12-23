import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

// Design colors
const TEAL = '#25a3b6';
const NAVY = '#1f2f66';
const TEXT = '#2b3a4a';
const BORDER = '#dfe8ee';

const ROLES = [
    { value: 'student', label: 'Student' },
    { value: 'instructor', label: 'Instructor' },
    { value: 'hr', label: 'HR' },
];

// Field box: label on top, value below, all inside one rounded border
const boxStyle = {
    border: `1.5px solid ${BORDER}`,
    borderRadius: '16px',
    background: '#fff',
    padding: '14px 20px 16px',
    minHeight: '82px',
};

const labelStyle = {
    display: 'block',
    fontSize: '13px',
    fontWeight: '600',
    color: TEAL,
    marginBottom: '4px',
    lineHeight: 1.3,
};

const inputStyle = {
    fontSize: '16px',
    color: TEXT,
    background: 'transparent',
    lineHeight: 1.4,
    height: 'auto',
};

// Defined outside AddUser so inputs keep focus while typing
const Field = ({
    label,
    name,
    value,
    onChange,
    type = 'text',
    placeholder = '',
    required = false,
    autoComplete = 'off',
}) => (
    <div style={boxStyle}>
        <label htmlFor={name} style={labelStyle}>
            {label}
        </label>

        <input
            id={name}
            type={type}
            name={name}
            className="form-control border-0 p-0 shadow-none"
            placeholder={placeholder}
            style={inputStyle}
            value={value}
            onChange={onChange}
            required={required}
            autoComplete={autoComplete}
        />
    </div>
);

const UploadBox = ({ title, field, file, onChange }) => (
    <label
        className="d-flex align-items-center justify-content-center text-center w-100"
        style={{
            minHeight: '96px',
            border: `2px dashed ${TEAL}`,
            borderRadius: '16px',
            background: '#eaf5fa',
            color: '#3d566b',
            fontSize: '16px',
            cursor: 'pointer',
            padding: '12px',
        }}
    >
        <span>{file?.name || title}</span>

        <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => onChange(e, field)}
        />
    </label>
);

const AddUser = () => {
    const navigate = useNavigate();

    const [role, setRole] = useState('student');

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        guardian: '',
        linkedin: '',
        cnic: '',
        password: '',
    });

    const [files, setFiles] = useState({
        photo: null,
        cnicFront: null,
        cnicBack: null,
    });

    usePageHeader({
        title: 'Add user',
    });

    // Input Change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // File Change
    const handleFileChange = (e, field) => {
        const file = e.target.files?.[0] || null;

        setFiles((prev) => ({
            ...prev,
            [field]: file,
        }));
    };

    // Submit Form
    const handleSubmit = (e) => {
        e.preventDefault();

        // Connect your existing create-user API here.
        // The backend endpoint and service method are
        // not available in the supplied code.

        toast.info('Form is ready. Connect the Create User API to save the account.');
    };

    return (
        <div className="container-fluid px-0">

            {/* Main Form Card */}
            <div
                className="card"
                style={{
                    borderRadius: '24px',
                    border: `1px solid ${BORDER}`,
                    boxShadow: 'none',
                    maxWidth: '100%',
                }}
            >

                <div className="card-body p-3 p-md-4">

                    <form onSubmit={handleSubmit} autoComplete="off">

                        {/* Role Tabs */}
                        <div className="d-flex gap-2 mb-3 flex-wrap">

                            {ROLES.map((item) => {
                                const active = role === item.value;

                                return (
                                    <button
                                        key={item.value}
                                        type="button"
                                        onClick={() => setRole(item.value)}
                                        className="btn"
                                        style={{
                                            borderRadius: '999px',
                                            padding: '7px 16px',
                                            fontSize: '14px',
                                            fontWeight: '700',
                                            lineHeight: 1.3,
                                            color: NAVY,
                                            background: active ? '#e3f1f6' : '#fff',
                                            border: active
                                                ? '1px solid #d3e7ee'
                                                : `1px solid ${BORDER}`,
                                        }}
                                    >
                                        {item.label}
                                    </button>
                                );
                            })}

                        </div>

                        {/* Form Fields */}
                        <div className="row gx-4 gy-3">

                            <div className="col-md-6">
                                <Field
                                    label="Full name"
                                    name="name"
                                    placeholder="Enter full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <Field
                                    label="Email"
                                    name="email"
                                    type="email"
                                    placeholder="Enter email address"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <Field
                                    label="Phone number"
                                    name="phone"
                                    type="tel"
                                    placeholder="03XX XXXXXXX"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <Field
                                    label="Guardian phone number"
                                    name="guardian"
                                    type="tel"
                                    placeholder="03XX XXXXXXX"
                                    value={formData.guardian}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-6">
                                <Field
                                    label="LinkedIn profile link"
                                    name="linkedin"
                                    type="url"
                                    placeholder="linkedin.com/in/username"
                                    value={formData.linkedin}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-6">
                                <Field
                                    label="CNIC number"
                                    name="cnic"
                                    placeholder="35202-0000000-0"
                                    value={formData.cnic}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-12">
                                <Field
                                    label="Temporary password"
                                    name="password"
                                    type="password"
                                    placeholder="Enter temporary password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    autoComplete="new-password"
                                />
                            </div>

                            {/* Upload Files */}
                            <div className="col-md-4 d-flex">
                                <UploadBox
                                    title="Upload photo"
                                    field="photo"
                                    file={files.photo}
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div className="col-md-4 d-flex">
                                <UploadBox
                                    title="CNIC front"
                                    field="cnicFront"
                                    file={files.cnicFront}
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div className="col-md-4 d-flex">
                                <UploadBox
                                    title="CNIC back"
                                    field="cnicBack"
                                    file={files.cnicBack}
                                    onChange={handleFileChange}
                                />
                            </div>

                        </div>

                        {/* Buttons */}
                        <div className="d-flex justify-content-end gap-3 mt-3">

                            <button
                                type="button"
                                className="btn"
                                style={{
                                    borderRadius: '16px',
                                    padding: '12px 24px',
                                    fontSize: '15px',
                                    fontWeight: '700',
                                    color: NAVY,
                                    background: '#fff',
                                    border: `2px solid ${NAVY}`,
                                }}
                                onClick={() => navigate('/admin/users')}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="btn"
                                style={{
                                    borderRadius: '16px',
                                    padding: '12px 24px',
                                    fontSize: '15px',
                                    fontWeight: '700',
                                    color: '#fff',
                                    background: `linear-gradient(135deg, ${NAVY}, #1e4a8a)`,
                                    border: '2px solid transparent',
                                }}
                            >
                                Create account
                            </button>

                        </div>

                    </form>

                </div>
            </div>

        </div>
    );
};

export default AddUser;
