# UDevs Hub: how to build pages, use components, buttons and cards

This guide is for everyone building pages in this repo. The working example is the
**Admin overview** page: `src/jsx/pages/admin/AdminOverview.jsx`.

To see it, run `npm run dev` and open `/admin/overview`. Every component in this guide
appears on that page. Copy from it.

---

## 1. The rules (read these first)

1. **Don't write new CSS for things that already exist.** Use the classes and components below.
   If you need a new style, ask first. It goes in `src/assets/scss/components/` as a `_udevs-*.scss` file.
2. **Don't hardcode colours.** Use the classes (`btn-primary`, `chip-success`...) or the SCSS
   variables (`$navy`, `$ocean`, `$cyan`, `$muted`, `$line`...) from `abstracts/_variable.scss`.
3. **Don't copy anything from `src/jsx/components/Dashboard`.** It is the old template dashboard,
   kept only as a placeholder on overview pages. It will be deleted once the real overviews are built.
4. **API calls go in `src/services/`**, never directly inside a page.
5. **Shared components go in `src/jsx/components/common/`**. Pages go in `src/jsx/pages/<role>/`.

---

## 2. Where things go

```
src/
├─ services/                      ← API calls (one file per area: UserService, CourseService...)
├─ jsx/
│  ├─ pages/
│  │  ├─ admin/                   ← admin pages     (AdminOverview.jsx is the example)
│  │  ├─ hr/                      ← hr pages
│  │  ├─ instructor/              ← instructor pages
│  │  ├─ student/                 ← student pages
│  │  └─ customer/                ← customer pages
│  ├─ components/common/          ← shared components (DataTable, StatCard...)
│  ├─ layouts/nav/roleMenus.js    ← sidebar menus per role (and route paths)
│  ├─ layouts/nav/PageHeaderContext.jsx ← usePageHeader (top header)
│  └─ index.jsx                   ← routes
└─ assets/scss/components/_udevs-kit.scss, _udevs-cards.scss  ← UI kit styles
```

---

## 3. How to build a new page (step by step)

Example: build **Admin → Courses**.

### Step 1: The menu item already exists

Open `src/jsx/layouts/nav/roleMenus.js`. The item is already there:

```js
{ title: 'Courses', to: '/admin/courses', icon: 'fa-solid fa-book' },
```

Today that route shows a "Coming soon" page. Only add a new item here if the design has a page
that is not in the menu yet. The route is created automatically from this list.

### Step 2: Create the service

`src/services/CourseService.js`. Copy the pattern from `UserService.js`:

```js
import axiosInstance from './AxiosInstance';

const USE_MOCK = true;          // true until the backend endpoint is ready

const MOCK_COURSES = [
    { id: 1, name: 'Full Stack Web Development', duration: '6 months', status: 'active' },
];

export async function getCourses() {
    if (USE_MOCK) {
        return new Promise((resolve) => setTimeout(() => resolve([...MOCK_COURSES]), 400));
    }
    const { data } = await axiosInstance.get('/courses');
    return data;
}
```

When the backend is ready, set `USE_MOCK = false`. The page does not change.

### Step 3: Create the page

`src/jsx/pages/admin/AdminCourses.jsx`:

```jsx
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { getCourses } from '../../../services/CourseService';
import { DataTable, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const AdminCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    // Top header: title and buttons for this page
    usePageHeader({
        title: 'Courses',
        actions: <button type="button" className="btn btn-gradient btn-sm">Add course</button>,
    });

    // Load data through the service
    useEffect(() => {
        getCourses()
            .then(setCourses)
            .catch(() => toast.error('Could not load courses'))
            .finally(() => setLoading(false));
    }, []);

    const columns = [
        { key: 'name', title: 'Course' },
        { key: 'duration', title: 'Duration' },
        { key: 'status', title: 'Status', render: (row) => <StatusChip status={row.status} /> },
    ];

    return (
        <div className="card">
            <div className="card-body">
                <DataTable columns={columns} rows={courses} loading={loading} />
            </div>
        </div>
    );
};

export default AdminCourses;
```

### Step 4: Connect the route

In `src/jsx/index.jsx`, import the page and add one line to the `PAGES` map:

```jsx
import AdminCourses from "./pages/admin/AdminCourses";

const PAGES = {
  '/admin/overview': <AdminOverview />,
  '/admin/courses': <AdminCourses />,      // ← add a line like this
};
```

The key must be the same path as `to` in `roleMenus.js`. Menu items with no entry show "Coming soon".
Overview pages with no entry show the old template dashboard until their real page is built.

### Step 5: Check it

1. Open the page in the browser. In the sidebar, use **Switch profile** to test as the right role.
2. Check light and dark mode, and a phone-width window.
3. Run `npx eslint src/jsx/pages/admin/AdminCourses.jsx`.

---

## 4. The top header (dynamic)

The header shows the **page title** on the left. On the right it shows **page buttons**,
the **role chip** and the **avatar + name** (with a Profile / Log out menu).

The title is the sidebar item's name by default, so most pages need nothing.
To change it, call `usePageHeader` at the top of your page:

```jsx
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

usePageHeader({
    title: 'Welcome, Usama',                     // optional: default = sidebar item name
    subtitle: 'Here is what is happening today', // optional: small grey line under the title
    actions: (                                   // optional: buttons on the right
        <button type="button" className="btn btn-gradient btn-sm" onClick={() => setShowAdd(true)}>
            Add user
        </button>
    ),
    showRole: true,                              // optional: hide the role chip with false
    showUser: true,                              // optional: hide avatar + name with false
});
```

- It resets automatically when you leave the page.
- If the title depends on data (e.g. the user's name after loading), pass the value in the
  second argument so the header updates: `usePageHeader({ title: \`Welcome, ${name}\` }, [name]);`
- Use `btn-sm` for header buttons.

### Header icon links (e.g. the admin Settings gear)

Pages that open from an icon in the header, instead of the sidebar, are listed in
`ROLE_HEADER_LINKS` in `src/jsx/layouts/nav/roleMenus.js`:

```js
export const ROLE_HEADER_LINKS = {
    [ROLES.ADMIN]: [
        { title: 'Settings', to: '/admin/settings', icon: 'fa-solid fa-gear' },
    ],
};
```

Each link gets a round icon in the header and an item in the avatar menu, and its route is
created automatically. Connect the page in the `PAGES` map, the same as a sidebar page.

---

## 5. Shared components

Import them all from one place:

```jsx
import { DataTable, StatusChip, StatCard, InfoCard } from '../../components/common';
```

(The path depends on your folder. From `pages/<role>/` it is `../../components/common`.)

### Cards

| Component | What it is | Example |
|---|---|---|
| `StatCard` | Big number + label | `<StatCard value={128} label="Students" loading={loading} />` |
| `InfoCard` | Title, text, anything below it. `accent` = ocean top border | `<InfoCard accent title="Order a service" text="Web hosting · VPS"><button className="btn btn-primary btn-sm">Browse</button></InfoCard>` |
| `ProfileCard` | Avatar + name + email | `<ProfileCard name="Usama" email="usama@udevs.company" />` |
| `InfoBand` | Light-blue strip with text and a button on the right | `<InfoBand title="Today · FS-01" text="5:00 to 7:00 PM"><button className="btn btn-gradient">Mark attendance</button></InfoBand>` |
| `RingCard` | Circular % ring | `<RingCard value={86} title="Attendance" text="31 present · 3 absent" />` |
| `BarChartCard` | Simple bar chart | `<BarChartCard title="Enrollments per month" data={[{ label: 'Jun', value: 12 }]} loading={loading} />` |
| `ActivityCard` | List of recent events | `<ActivityCard title="Recent activity" items={[{ id: 1, text: 'Class created', time: '2h' }]} />` |

Put stat cards in a grid:

```jsx
<div className="row">
    <div className="col-xl-2 col-md-4 col-6 mb-4"><StatCard value={128} label="Students" /></div>
    <div className="col-xl-2 col-md-4 col-6 mb-4"><StatCard value={9} label="Instructors" /></div>
</div>
```

A plain card (when none of the above fits):

```jsx
<div className="card">
    <div className="card-body">
        <h3 className="mb-3">Section title</h3>
        ...
    </div>
</div>
```

Add `card-accent` next to `card` to get the ocean top border.

### Data

| Component | Props | Example |
|---|---|---|
| `DataTable` | `columns`, `rows` (each row needs an `id`), `loading`, `pageSize` (10), `emptyText` | see below |
| `StatusChip` | `status`: approved, active, present → green; pending, late → amber; interview → blue; rejected, absent → red | `<StatusChip status="pending" />` |
| `FilterTabs` | `tabs` [{value, label, count}], `value`, `onChange` | `<FilterTabs tabs={tabs} value={tab} onChange={setTab} />` |
| `Avatar` | `name`, `size="sm"` (optional). Shows initials | `<Avatar name="Ayesha Aslam" size="sm" />` |

```jsx
const columns = [
    { key: 'name', title: 'Name' },
    { key: 'email', title: 'Email' },
    { key: 'status', title: 'Status', render: (row) => <StatusChip status={row.status} /> },
    {
        key: 'actions', title: '', className: 'text-end',
        render: (row) => <button className="btn btn-outline-primary btn-sm" onClick={() => edit(row)}>Edit</button>,
    },
];

<DataTable columns={columns} rows={users} loading={loading} pageSize={5} />
```

### Forms

| Component | Props | Example |
|---|---|---|
| `FormField` | `name`, `label`, `type`, `placeholder`, `as="select"`. **Must be inside a Formik `<Form>`** | `<FormField name="email" label="Email" type="email" />` |
| `UploadBox` | `label`, `file`, `onChange`, `accept` | `<UploadBox label="CNIC front" file={docs.cnicFront} onChange={(f) => setDocs({ ...docs, cnicFront: f })} />` |
| `AttendanceToggle` | `value` (present / late / absent), `onChange` | `<AttendanceToggle value={status} onChange={setStatus} />` |

A full form (Formik + Yup). The working version is the **Add user** modal in `AdminOverview.jsx`:

```jsx
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { FormField } from '../../components/common';

const schema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Enter a valid email').required('Email is required'),
});

<Formik initialValues={{ name: '', email: '' }} validationSchema={schema} onSubmit={handleSave}>
    {({ isSubmitting }) => (
        <Form>
            <FormField name="name" label="Full name" />
            <FormField name="email" label="Email" type="email" />
            <FormField name="role" label="Role" as="select">
                <option value="student">Student</option>
                <option value="instructor">Instructor</option>
            </FormField>
            <button type="submit" className="btn btn-gradient" disabled={isSubmitting}>Save</button>
        </Form>
    )}
</Formik>
```

---

## 6. Buttons

| Class | Use it for | Example |
|---|---|---|
| `btn btn-gradient` | The **main action** on a screen (one per screen) | Save, Add user, Mark attendance |
| `btn btn-primary` | Normal actions | Browse services |
| `btn btn-outline-primary` | Secondary actions | Cancel, Edit, Previous / Next |
| `btn btn-whatsapp` | WhatsApp links (green) | Ask price on WhatsApp |
| `btn-sm` | Add to any of the above for small buttons (tables, header, cards) | `btn btn-primary btn-sm` |

```jsx
<button type="button" className="btn btn-gradient">Save</button>
<button type="button" className="btn btn-outline-primary btn-sm">Cancel</button>

<a className="btn btn-whatsapp btn-sm" href="https://wa.me/923249351851" target="_blank" rel="noreferrer">
    <i className="fa-brands fa-whatsapp me-2"></i>Ask on WhatsApp
</a>
```

Icons: use Font Awesome 6 classes (`fa-solid fa-plus`, `fa-solid fa-pen`, `fa-brands fa-whatsapp`).
They are already installed.

---

## 7. Other UI kit classes

| Class | What it does |
|---|---|
| `chip chip-success` / `chip-warning` / `chip-info` / `chip-danger` | Small coloured label. Prefer `<StatusChip>` for statuses |
| `tag-pill` | Small pill tag, e.g. "New" or "Developer demo" |
| `field-box` + `field-label` | Input with the small cyan label inside (FormField does this for you) |
| `upload-box` | Dashed upload area (UploadBox does this for you) |
| `card-accent` | Ocean top border on a card |
| `stat-card`, `stat-value`, `stat-label` | Stat card parts (StatCard does this for you) |
| `seg-control` | Present / Late / Absent buttons (AttendanceToggle does this for you) |
| `panel-gradient` | Blue gradient panel with white text (banners, posters) |
| `panel-dashed` | Dashed placeholder panel |
| `text-caption` | Small grey caption text |

## 8. Text sizes

Use the plain tags. The sizes are already set to match the design:

| Tag | Use for |
|---|---|
| `h1` | Page title (the header does this, don't add another) |
| `h2` | Big section heading inside a page (rare) |
| `h3` | Card titles and section titles (most common) |
| `p` | Normal text |
| `small` / `.text-caption` | Captions, times, helper text |

---

## 9. Messages and confirmations

```jsx
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

toast.success('User added');          // small message top-right
toast.error('Could not save');

// Confirm before deleting
const result = await Swal.fire({
    title: 'Delete this user?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Delete',
});
if (result.isConfirmed) { /* call the service */ }
```

The toast container is already in the layout. Don't add another one.

---

## 10. Testing as different roles

In development, the sidebar has **Switch profile** above **Log out**. Click it and choose
Admin, HR, Instructor, Student or Customer. The menu, the role chip and the allowed routes change.

It only shows in `npm run dev` and only when no real login role exists.

---

## 11. Git workflow

1. Work on **your own branch** (`<name>-dev`). Never commit straight to `staging` or `main`.
2. Before starting: `git pull origin staging` into your branch.
3. Small commits with clear names, e.g. `Add admin courses page`.
4. Push your branch and open a **PR into `staging`**. Assign it to Ayesha or Muneeb to review it.
6. Never commit `.env`, keys or passwords.

---

## 12. Checklist before you open a PR

- [ ] The page matches the design slide (colours, radius, spacing).
- [ ] Only classes and components from this guide. No new hardcoded colours.
- [ ] Data comes from a service in `src/services/`, with `USE_MOCK` if the API isn't ready.
- [ ] Loading and empty states work (`loading` prop, `emptyText`).
- [ ] Works in dark mode and on a phone-width window.
- [ ] `npx eslint <your files>` shows no errors (the `react/prop-types` warning can be ignored for now).
- [ ] No `console.log` left behind.
