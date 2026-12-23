import { useRef } from 'react';

/**
 * Dashed upload box from the UI kit (slide 2: Upload photo, CNIC front, CNIC back).
 * Usage: <UploadBox label="CNIC front" file={file} onChange={setFile} accept="image/*" />
 */
const UploadBox = ({ label, file, onChange, accept = 'image/*,.pdf' }) => {
    const inputRef = useRef(null);

    return (
        <div
            className="upload-box h-100"
            role="button"
            tabIndex={0}
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        >
            <i className="fa-solid fa-cloud-arrow-up d-block mb-1"></i>
            {file ? file.name : label}
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                className="d-none"
                onChange={(e) => onChange(e.target.files?.[0] || null)}
            />
        </div>
    );
};

export default UploadBox;
