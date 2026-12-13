/**
 * Gradient avatar with initials.
 * Usage: <Avatar name="Ayesha Khan" />  or  <Avatar name="Usama" size="sm" />
 */
const initials = (name = '') =>
    name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('');

const Avatar = ({ name, size }) => (
    <span className={`avatar ${size === 'sm' ? 'avatar-sm' : ''}`} aria-hidden="true">
        {initials(name)}
    </span>
);

export default Avatar;
