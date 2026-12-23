import Avatar from './Avatar';

/**
 * Person card: avatar + name + email (Admin → Users design).
 * Usage: <ProfileCard name="Usama" email="usama@udevs.company" />
 */
const ProfileCard = ({ name, email, accent = true }) => (
    <div className={`card ${accent ? 'card-accent' : ''}`}>
        <div className="card-body profile-card">
            <Avatar name={name} />
            <div>
                <h3>{name}</h3>
                <p>{email}</p>
            </div>
        </div>
    </div>
);

export default ProfileCard;
