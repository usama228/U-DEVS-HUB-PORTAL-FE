import Avatar from './Avatar';

/**
 * Person card: avatar + name + email (Admin → Users design).
 * Usage: <ProfileCard name="Usama" email="usama@udevs.company" />
 */
const ProfileCard = ({ name, email, accent = true }) => (
    <div className={`card h-100 ${accent ? 'card-accent' : ''}`}>
        <div className="card-body profile-card">
            <Avatar name={name} />
            <div className="min-w-0">
                <h3>{name}</h3>
                <p>{email}</p>
            </div>
        </div>
    </div>
);

export default ProfileCard;
