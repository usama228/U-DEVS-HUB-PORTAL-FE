import { createContext, useContext, useLayoutEffect, useMemo, useState } from 'react';

/**
 * Lets any page customise the top header.
 *
 * In a page:
 *   usePageHeader({
 *     title: 'Users',                         // default: the sidebar item's name
 *     subtitle: 'All accounts and documents',  // optional small line under the title
 *     actions: <button className="btn btn-gradient btn-sm">Add user</button>,  // optional buttons
 *     showRole: true,                         // role chip (default true)
 *     showUser: true,                         // avatar + name + menu (default true)
 *   }, [deps]);                               // re-apply when these values change
 *
 * The header resets to its defaults when the page unmounts.
 */
const PageHeaderContext = createContext({ header: {}, setHeader: () => {} });

export const PageHeaderProvider = ({ children }) => {
    const [header, setHeader] = useState({});
    const value = useMemo(() => ({ header, setHeader }), [header]);
    return <PageHeaderContext.Provider value={value}>{children}</PageHeaderContext.Provider>;
};

/** Read the current page's header settings (used by Header.jsx). */
export const usePageHeaderConfig = () => useContext(PageHeaderContext).header;

/** Set the header from a page. */
export const usePageHeader = (config, deps = []) => {
    const { setHeader } = useContext(PageHeaderContext);
    useLayoutEffect(() => {
        setHeader(config);
        return () => setHeader({});
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);
};
