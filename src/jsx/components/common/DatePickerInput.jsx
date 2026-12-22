import { forwardRef } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

/**
 * Themed date picker (no Formik needed).
 * The label is shown inside the box ("Select date") until a date is picked.
 * Value in and out is a 'YYYY-MM-DD' string ('' when empty), ready for the API.
 * Styling: .udevs-date and .udevs-calendar in _udevs-inputs.scss.
 *
 * Usage:
 *   <DatePickerInput label="Select date" name="date" value={date} onChange={setDate} />
 *   minDate / maxDate ('YYYY-MM-DD') limit the days that can be picked.
 *   size="sm" gives the compact toolbar button (38px high, fits its text).
 */

// 'YYYY-MM-DD' <-> Date in local time (no timezone shift)
const toDate = (value) => {
    if (!value) return null;
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
};

const toValue = (date) => {
    if (!date) return '';
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
};

// The visible box: same look as SelectInput, calendar icon first
const DateBox = forwardRef(({ value, onClick, placeholder, disabled, id, size }, ref) => (
    <button
        ref={ref}
        id={id}
        type="button"
        className={`udevs-date ${value ? '' : 'is-empty'} ${size === 'sm' ? 'is-sm' : ''}`}
        onClick={onClick}
        disabled={disabled}
    >
        <i className="fa-regular fa-calendar" aria-hidden="true" />
        <span>{value || placeholder}</span>
    </button>
));
DateBox.displayName = 'DateBox';

const DatePickerInput = ({
    label,
    name,
    value,
    onChange,
    disabled = false,
    minDate,
    maxDate,
    size,
}) => (
    <DatePicker
        id={name}
        selected={toDate(value)}
        onChange={(date) => onChange(toValue(date))}
        placeholderText={label}
        ariaLabelledBy={name}
        dateFormat="dd MMM yyyy"
        disabled={disabled}
        minDate={minDate ? toDate(minDate) : undefined}
        maxDate={maxDate ? toDate(maxDate) : undefined}
        customInput={<DateBox size={size} />}
        calendarClassName="udevs-calendar"
        wrapperClassName={`udevs-date-wrapper ${size === 'sm' ? 'is-sm' : ''}`}
        popperPlacement="bottom-end"
        showPopperArrow={false}
    />
);

export default DatePickerInput;
