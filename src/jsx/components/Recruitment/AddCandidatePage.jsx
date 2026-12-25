import { Form, Formik } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as Yup from 'yup';

import { RECRUITMENT_STAGES } from '../../../constants/recruitment';
import { createCandidate } from '../../../services/RecruitmentService';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { useCurrentUser } from '../../layouts/nav/useCurrentUser';
import { FormField, UploadBox } from '../common';

/**
 * Add candidate page, shared by Admin and HR (design: HR → Add candidate).
 *   /admin/recruitment/add  (pages/admin/AdminAddCandidate.jsx)
 *   /hr/recruitment/add     (pages/hr/HrAddCandidate.jsx)
 * `backTo` is that portal's recruitment board: Cancel and Save go back there.
 * Saving writes an entry to the activity log.
 */

const EMPTY_CANDIDATE = {
    name: '',
    position: '',
    status: 'applied',
    email: '',
    phone: '',
    notes: '',
    document: null,
};

const PHONE = /^03\d{2}\s?\d{7}$/;

const candidateSchema = Yup.object({
    name: Yup.string().trim().required('Enter the candidate name'),
    position: Yup.string().trim().required('Enter the position'),
    status: Yup.string()
        .oneOf(RECRUITMENT_STAGES.map((stage) => stage.key))
        .required('Choose a stage'),
    email: Yup.string().trim().email('Enter a valid email').required('Enter the email'),
    phone: Yup.string().trim().matches(PHONE, 'Use the format 03XX XXXXXXX').required('Enter the phone number'),
    notes: Yup.string().trim().max(500, 'Keep notes under 500 characters'),
    document: Yup.mixed().required('Upload the CV or document'),
});

const stageLabel = (key) => RECRUITMENT_STAGES.find((stage) => stage.key === key)?.label || key;

const AddCandidatePage = ({ backTo }) => {
    const navigate = useNavigate();
    const { name: currentUserName } = useCurrentUser();

    usePageHeader({ title: 'Add candidate' });

    const handleSubmit = async (values, { setSubmitting }) => {
        // The file goes to the upload API later; the candidate record gets the details only
        const { document, ...details } = values;
        const payload = {
            ...details,
            documentName: document.name,
            // TODO: send the file with FormData when the upload API is ready
        };
        try {
            const created = await createCandidate(payload, currentUserName);
            toast.success(`${created.name} added to ${stageLabel(created.status)}`);
            navigate(backTo);
        } catch {
            toast.error('Could not add the candidate');
            setSubmitting(false);
        }
    };

    return (
        <div className="card">
            <div className="card-body">
                <Formik initialValues={EMPTY_CANDIDATE} validationSchema={candidateSchema} onSubmit={handleSubmit}>
                    {({ values, errors, touched, submitCount, setFieldValue, setFieldTouched, isSubmitting }) => (
                        <Form noValidate autoComplete="off">
                            <div className="row">
                                <div className="col-md-6">
                                    <FormField required name="name" label="Candidate name" placeholder="Sana Rehman" />
                                </div>
                                <div className="col-md-6">
                                    <FormField required name="position" label="Position" placeholder="Instructor, Web" />
                                </div>
                                <div className="col-md-6">
                                    <FormField required name="email" label="Email" type="email" placeholder="sana@mail.com" />
                                </div>
                                <div className="col-md-6">
                                    <FormField required name="phone" label="Phone" type="tel" placeholder="0300 1112223" />
                                </div>
                                <div className="col-md-6">
                                    <FormField required name="status" label="Stage" as="select">
                                        {RECRUITMENT_STAGES.map((stage) => (
                                            <option key={stage.key} value={stage.key}>
                                                {stage.label}
                                            </option>
                                        ))}
                                    </FormField>
                                </div>
                                <div className="col-md-6">
                                    <UploadBox
                                        label="Upload CV / document"
                                        accept=".pdf,.doc,.docx,image/*"
                                        required
                                        file={values.document}
                                        onChange={(file) => {
                                            setFieldValue('document', file);
                                            setFieldTouched('document', true, false);
                                        }}
                                        error={(touched.document || submitCount > 0) && errors.document ? errors.document : undefined}
                                    />
                                </div>
                                <div className="col-12 mt-3">
                                    <FormField name="notes" label="Notes" as="textarea" rows={3} placeholder="Strong React portfolio" />
                                </div>
                            </div>

                            <div className="d-flex justify-content-end gap-2 mt-2">
                                <Link to={backTo} className="btn btn-outline-primary">
                                    Cancel
                                </Link>
                                <button type="submit" className="btn btn-gradient" disabled={isSubmitting}>
                                    {isSubmitting ? 'Saving…' : 'Save candidate'}
                                </button>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
};

export default AddCandidatePage;
