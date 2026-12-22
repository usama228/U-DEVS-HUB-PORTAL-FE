import { useState } from 'react';
import { Dropdown } from 'react-bootstrap';

import { chipClassFor } from './statusColors';

/**
 * Status chip you can click to change the status (e.g. Users → Active / Inactive).
 * Shows the current status as a chip with ▾; the menu lists the options as chips.
 * `onChange` may return a Promise: the chip shows "saving…" until it settles.
 * Confirmation (e.g. before deactivating) is the page's job, inside onChange.
 *
 * Usage:
 *   <StatusMenu
 *       status={user.status}
 *       options={['active', 'inactive']}
 *       onChange={(status) => changeStatus(user, status)}
 *   />
 */
const StatusMenu = ({ status, options = ['active', 'inactive'], onChange, disabled = false }) => {
    const [saving, setSaving] = useState(false);

    const handleSelect = async (value) => {
        if (value === status) return;
        setSaving(true);
        try {
            await onChange(value);
        } finally {
            setSaving(false);
        }
    };

    return (
        <Dropdown onSelect={handleSelect}>
            <Dropdown.Toggle
                as="button"
                type="button"
                className={`chip ${chipClassFor(status)} status-menu-toggle`}
                disabled={disabled || saving}
                aria-label={`Status: ${status}. Change status`}
            >
                {saving ? 'saving…' : status}
                <i className="fa-solid fa-chevron-down" aria-hidden="true" />
            </Dropdown.Toggle>

            <Dropdown.Menu className="udevs-tool-menu status-menu">
                {options.map((option) => (
                    <Dropdown.Item key={option} as="button" type="button" eventKey={option} active={option === status}>
                        <span className={`chip ${chipClassFor(option)}`}>{option}</span>
                        {option === status && <i className="fa-solid fa-check" aria-hidden="true" />}
                    </Dropdown.Item>
                ))}
            </Dropdown.Menu>
        </Dropdown>
    );
};

export default StatusMenu;
