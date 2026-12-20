import { useSelector } from 'react-redux';

/**
 * The logged-in user, for the header and "Welcome, <name>" titles.
 *
 * Usage:
 *   const { name, firstName, photo } = useCurrentUser();
 *   usePageHeader({ title: `Welcome, ${firstName}` }, [firstName]);
 *
 * name:      full display name (falls back to the e-mail name, then "User")
 * firstName: first word of the name
 * photo:     profile image URL, or null (Avatar then shows the initials)
 */
export const useCurrentUser = () => {
    const auth = useSelector((state) => state.auth.auth) || {};

    let name = auth.name || auth.displayName;
    if (!name && auth.email) {
        const prefix = auth.email.split('@')[0];
        name = prefix.charAt(0).toUpperCase() + prefix.slice(1);
    }
    name = name || 'User';

    return {
        name,
        firstName: name.split(/\s+/)[0],
        photo: auth.avatar || auth.photoURL || auth.profileImage || null,
    };
};
