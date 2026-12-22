import { useRef } from 'react';

/**
 * Dashed upload box from the UI kit (slide 2: Upload photo, CNIC front, CNIC back).
 * Usage: <UploadBox label="CNIC front" file={file} onChange={setFile} accept="image/*" required error={error} />
 * `required` adds a * to the label; `error` shows a red border and the message under the box.
 */
const UploadBox = ({ label, file, onChange, accept = 'image/*,.pdf', required = false, error }) => {
    const inputRef = useRef(null);

    return (
        <div className="h-100">
            <div
                className={`upload-box h-100 ${error ? 'has-error' : ''}`}
                role="button"
                tabIndex={0}
                onClick={() => inputRef.current?.click()}
                onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
            >
                <i className="fa-solid fa-cloud-arrow-up d-block mb-1"></i>
                {file ? file.name : label}
                {!file && required && <span className="field-required" aria-hidden="true"> *</span>}
                <input
                    ref={inputRef}
                    type="file"
                    accept={accept}
                    className="d-none"
                    onChange={(e) => onChange(e.target.files?.[0] || null)}
                />
            </div>
            {error && <small className="text-danger">{error}</small>}
        </div>
    );
};

export default UploadBox;
