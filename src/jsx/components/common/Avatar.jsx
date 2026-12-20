/**
 * Round avatar: a profile photo filling the circle, or the initials centred on the brand gradient.
 * Usage: <Avatar name="Ayesha Khan" />  or  <Avatar name="Usama" size="sm" />  or  <Avatar name="Usama" src={photoUrl} />
 */
const initials = (name = '') =>
    name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('');

const Avatar = ({ name, size, src }) => (
    <span className={`avatar udevs-avatar ${size === 'sm' ? 'avatar-sm' : ''}`} aria-hidden="true">
        {src ? <img src={src} alt="" /> : initials(name)}
    </span>
);

export default Avatar;
