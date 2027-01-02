# UDevs Hub: how to build pages, use components, buttons and cards

This guide is for everyone building pages in this repo.

- **The design pack** (`udevs-hub-design.html`) is the reference for every screen.
- **The demo page** shows every component working: run `npm run dev` and open `/admin/overview`
  (file: `src/jsx/pages/admin/AdminOverview.jsx`). It is a demo only: Sana will replace it with the
  real Admin overview, so study it before you start.

---

## 1. The rules (read these first)

1. **Every screen already has its own page file.** You only edit **your own page file** in
   `src/jsx/pages/<role>/`. Don't edit `src/jsx/index.jsx`, `src/App.jsx`, `roleMenus.js`,
   `routes/paths.js` or the global SCSS. If you need a new route or menu item, ask Ayesha or Muneeb.
2. **Don't write new CSS for things that already exist.** Use the classes and shared components below.
   No page-level colours, fonts or one-off card styles. If you really need a new style, ask first.
3. **Don't hardcode colours.** Use the classes (`btn-primary`, `chip-success`...) or the SCSS
   variables (`$navy`, `$ocean`, `$cyan`, `$muted`, `$line`...).
4. **Links:** use `Link` or `useNavigate` from React Router for every internal link. Never `<a href>`
   (only for outside links like WhatsApp). Paths always come from `ROUTES`, never typed as text.
5. **API calls go in `src/services/`**, never directly inside a page.

---

## 2. Where things go

```
src/
├─ services/                        ← API calls (one file per area: UserService, CourseService...)
├─ store/                           ← Redux: actions/, reducers/, selectors/
├─ App.jsx                          ← public routes (landing, services, login, sign up) — leads only
└─ jsx/
   ├─ index.jsx                     ← logged-in routes — leads only
   ├─ routes/paths.js               ← every route path (ROUTES) — leads only
   ├─ pages/
   │  ├─ public/                    ← Landing.jsx, Services.jsx
   │  ├─ auth/                      ← Login.jsx, Signup.jsx
   │  ├─ admin/                     ← AdminUsers.jsx, AdminCourses.jsx ...
   │  ├─ hr/  instructor/  student/  customer/
   ├─ components/
   │  ├─ common/                    ← shared components (DataTable, StatCard...)
   │  └─ <Folder>/                  ← parts of one page, e.g. components/AdminUsers/UserForm.jsx
   └─ layouts/nav/                  ← sidebar, header, roleMenus.js — leads only
```

### Who owns which file

| Page | Route | File | Owner |
|---|---|---|---|
| Landing | `/` | `pages/public/Landing.jsx` | Muneeb |
| Services | `/services` | `pages/public/Services.jsx` | Muneeb |
| Login | `/login` | `pages/auth/Login.jsx` | Affaq |
| Sign up | `/signup` | `pages/auth/Signup.jsx` | Affaq |
| Customer overview | `/customer/overview` | `pages/customer/CustomerOverview.jsx` | Vaneeza |
| Admin overview | `/admin/overview` | `pages/admin/AdminOverview.jsx` (**reference page**) | Ayesha |
| Admin users | `/admin/users` | `pages/admin/AdminUsers.jsx` | Sana |
| Admin add user | `/admin/users/add` | `pages/admin/AdminAddUser.jsx` | Sana |
| Admin courses | `/admin/courses` | `pages/admin/AdminCourses.jsx` | Taiba |
| Admin classes | `/admin/classes` | `pages/admin/AdminClasses.jsx` | Taiba |
| Admin enrollments | `/admin/enrollments` | `pages/admin/AdminEnrollments.jsx` | Affaq |
| Admin attendance | `/admin/attendance` | `pages/admin/AdminAttendance.jsx` | Asiya |
| Recruitment (admin + HR) | `/admin/recruitment`, `/hr/recruitment` | `components/Recruitment/RecruitmentPage.jsx` | Ayesha |
| Add candidate (admin + HR) | `/admin/recruitment/add`, `/hr/recruitment/add` | `components/Recruitment/AddCandidatePage.jsx` | Ayesha |
| HR overview | `/hr/overview` | `pages/hr/HrOverview.jsx` | Ayesha |
| HR people | `/hr/people` | `pages/hr/HrPeople.jsx` | Ayesha |

All other screens (HR, instructor, student, customer services/courses, admin recruitment, activity log,
admin services, AI Assistant, profile) also have placeholder files and are not assigned yet.

---

## 3. How to build your page (step by step)

Example: **Admin → Courses** (`src/jsx/pages/admin/AdminCourses.jsx`).

### Step 1: Get the code and make your branch

```bash
git checkout staging
git pull origin staging
npm install
git checkout -b feature/admin-courses
npm run dev
```

Open `/admin/courses`. Use **Switch profile** in the sidebar to be the right role. You will see "Coming soon".

### Step 2: Open your placeholder file

It looks like this:

```jsx
const AdminCourses = () => <ComingSoon title="Courses" />;
export default AdminCourses;
```

Replace everything in it with your real page. **Keep the file name and the `export default`.**
The page is already connected to its route and the sidebar.
If your page has its own parts (a form, a card list), put them in `src/jsx/components/AdminCourses/`.

### Step 3: Build the screen with static data first

> **See a finished example first:** `pages/admin/AdminOverview.jsx` is the reference page. It loads data
> from services (`DashboardService`, `EnrollmentService`), uses only shared components (no page CSS, no
> inline styles, no hard-coded colours), handles loading and error states, and shows the logged-in
> user's name with `useCurrentUser`. Copy its structure for your page.

Match the design pack exactly, using only shared components and UI kit classes:

```jsx
import { Link } from 'react-router-dom';
import { DataTable, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROUTES } from '../../routes/paths';

// Static data until the API is ready (matches the design)
const COURSES = [
    { id: 1, name: 'Full Stack Web Development', duration: '6 months', status: 'active' },
    { id: 2, name: 'Graphics Designer', duration: '3 months', status: 'active' },
];

const AdminCourses = () => {
    usePageHeader({
        title: 'Courses',
        actions: <button type="button" className="btn btn-gradient btn-sm">Add course</button>,
    });

    const columns = [
        { key: 'name', title: 'Course' },
        { key: 'duration', title: 'Duration' },
        { key: 'status', title: 'Status', render: (row) => <StatusChip status={row.status} /> },
    ];

    return (
        <div className="card">
            <div className="card-body">
                <DataTable columns={columns} rows={COURSES} />
                <Link to={ROUTES.ADMIN_CLASSES} className="btn btn-outline-primary btn-sm mt-3">
                    View classes
                </Link>
            </div>
        </div>
    );
};

export default AdminCourses;
```

### Step 4: Connect the API (when Ashas's endpoint is ready)

The flow is: **service → action → reducer → selector → page**.

**a) Service** — `src/services/CourseService.js` (the API call only):

```js
import axiosInstance from './AxiosInstance';

export async function getCourses() {
    const { data } = await axiosInstance.get('/courses');
    return data;
}
```

**b) Action** — `src/store/actions/CourseActions.js` (calls the service, sends the result to the store):

```js
import { getCourses } from '../../services/CourseService';

export const COURSES_LOADING = '[courses] loading';
export const COURSES_LOADED = '[courses] loaded';
export const COURSES_FAILED = '[courses] failed';

export const loadCourses = () => async (dispatch) => {
    dispatch({ type: COURSES_LOADING });
    try {
        dispatch({ type: COURSES_LOADED, payload: await getCourses() });
    } catch (error) {
        dispatch({ type: COURSES_FAILED, payload: error.message });
    }
};
```

**c) Reducer** — `src/store/reducers/CourseReducer.js` (keeps the data):

```js
import { COURSES_LOADING, COURSES_LOADED, COURSES_FAILED } from '../actions/CourseActions';

const initialState = { list: [], loading: false, error: null };

export function CourseReducer(state = initialState, action) {
    switch (action.type) {
        case COURSES_LOADING: return { ...state, loading: true, error: null };
        case COURSES_LOADED:  return { ...state, loading: false, list: action.payload };
        case COURSES_FAILED:  return { ...state, loading: false, error: action.payload };
        default:              return state;
    }
}
```

**d) Selectors** — `src/store/selectors/CourseSelectors.js` (how pages read the data):

```js
export const selectCourses = (state) => state.courses.list;
export const selectCoursesLoading = (state) => state.courses.loading;
export const selectCoursesError = (state) => state.courses.error;
```

**e) Register the reducer:** ask a lead to add `courses: CourseReducer` in `src/store/store.js`
(leads edit that file, so there are no conflicts).

**f) Use it in the page** — replace the static data:

```jsx
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadCourses } from '../../../store/actions/CourseActions';
import { selectCourses, selectCoursesLoading, selectCoursesError } from '../../../store/selectors/CourseSelectors';

const dispatch = useDispatch();
const courses = useSelector(selectCourses);
const loading = useSelector(selectCoursesLoading);
const error = useSelector(selectCoursesError);

useEffect(() => { dispatch(loadCourses()); }, [dispatch]);

// in the JSX:
{error && <p className="text-danger">Could not load courses. Please try again.</p>}
<DataTable columns={columns} rows={courses} loading={loading} emptyText="No courses yet." />
```

Every page needs a **loading**, an **empty** and an **error** state.

### Step 5: Check it and open a PR

1. Compare with the design slide. Check light and dark mode and a phone-width window.
2. Run `npx eslint src/jsx/pages/admin/AdminCourses.jsx`.
3. Push your branch and open a PR into `staging` (see section 11).

---

## 4. The top header (dynamic)

The header shows the **page title** on the left. On the right it shows **page buttons**,
the **avatar + user name** (with a Profile / Log out menu).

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
    showUser: true,                              // optional: hide avatar + name with false
});
```

- It resets automatically when you leave the page.
- If the title depends on data (e.g. the user's name after loading), pass the value in the
  second argument so the header updates: `usePageHeader({ title: \`Welcome, ${name}\` }, [name]);`
- For the logged-in user's name use the shared hook, never a typed-in name:
  `const { firstName } = useCurrentUser();` (from `layouts/nav/useCurrentUser`), then
  `usePageHeader({ title: \`Welcome, ${firstName}\` }, [firstName]);`
- Use `btn-sm` for header buttons.

### Header icon links (e.g. the admin Settings gear)

Pages that open from an icon in the header, instead of the sidebar, are listed in
`ROLE_HEADER_LINKS` in `src/jsx/layouts/nav/roleMenus.js` (leads only):

```js
export const ROLE_HEADER_LINKS = {
    [ROLES.ADMIN]: [
        { title: 'Settings', to: ROUTES.ADMIN_SETTINGS, icon: 'fa-solid fa-gear' },
    ],
};
```

Each link gets a round icon in the header and an item in the avatar menu.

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
| `RoleChip` | `role`: student blue, instructor green, hr amber, admin red | `<RoleChip role={user.role} />` |
| `RecruitmentBoard` | `candidates`, `loading`, `onMoveStage(candidate, stageKey)` (optional). One column per stage; with `onMoveStage` cards can be dragged to another column or moved with the stage chip on the card | `<RecruitmentBoard candidates={list} onMoveStage={moveStage} />` |
| `Timetable` | `classes` (from ClassService), `loading`, `emptyText`, `block` (pills fill the day column; the design uses it on admin, instructor and student), `timeHeader` (first header cell, default "Time"). Weekly grid, Mon–Sat, one coloured `.class-pill` per class | `<Timetable classes={classes} loading={loading} block timeHeader="" />` |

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
| `StatusMenu` | `status`, `options` (default `['active','inactive']`), `onChange(status)` (may return a Promise), `disabled`. Chip you click to change a status; colours from `statusColors.js`. Confirm inside `onChange` if needed | `<StatusMenu status={user.status} onChange={(s) => changeStatus(user, s)} />` |
| `SelectInput` | `label` (shown inside as placeholder), `name`, `value`, `options` [{value, label}], `onChange(value)`, `disabled`, `size="sm"` (compact, for toolbars). Themed dropdown, **no Formik needed** (filters) | `<SelectInput label="Select class" name="classCode" value={classCode} options={CLASS_OPTIONS} onChange={setClassCode} />` |
| `DatePickerInput` | `label` (shown inside until picked), `name`, `value` / `onChange` as `'YYYY-MM-DD'`, `disabled`, `minDate` / `maxDate` (`'YYYY-MM-DD'`, e.g. a From/To pair), `size="sm"` (compact button). Themed calendar, **no Formik needed** | `<DatePickerInput label="Select date" name="date" value={date} onChange={setDate} />` |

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

// The number lives in src/constants/contact.js: never type it in a page
import { WHATSAPP_DISPLAY, whatsappLink } from '../../../constants/contact';

<a className="btn btn-whatsapp btn-sm" href={whatsappLink('Hello UDevs, I want to ask about VPS.')} target="_blank" rel="noopener noreferrer">
    <i className="fa-brands fa-whatsapp me-2"></i>WhatsApp {WHATSAPP_DISPLAY}
</a>
```

**Courses and classes:** there is ONE source for each. Never keep your own list in a page.
- **Only admin can add, edit or delete** courses and classes (Admin → Courses, Admin → Classes). Every other portal (instructor, student, customer, HR, public website) only reads them: no Add / Edit / Delete buttons, and never call `createCourse`, `updateCourse`, `deleteCourse`, `createClass`, `updateClass` or `deleteClass` outside `pages/admin/`.
- Instructor → My classes shows only that instructor's classes; Student → Courses only has Enroll and Ask price on WhatsApp.
- Courses: `src/services/CourseService.js` (`getCourses`, `getPublicCourses` for the website). Edited in Admin → Courses.
- Classes: `src/services/ClassService.js` (`getClasses`). Edited in Admin → Classes. A class's `course` is the course name exactly as in CourseService, and its code starts with the course code (`FS-01`).
- Class times are 24-hour `'HH:MM'`. Show them with `formatTimeRange(start, end)` from `src/constants/schedule.js` ("5:00 PM to 7:00 PM"); `WEEK_DAYS` is there too.
- Show a weekly schedule with the shared `Timetable` component, not a table of your own. Pill colours (FS green, GD ocean, EC cyan, AI navy) are in `.class-pill` in `_udevs-kit.scss`; a new course code needs one `&.is-xx` line there.

**Recruitment stages:** the board columns and the status filter both use `RECRUITMENT_STAGES` from `src/constants/recruitment.js`. Add or rename a stage only there. The four recruitment stat cards (Recruitment page and HR Overview) come from `getRecruitmentStats(candidates)` in the same file, so both pages always show the same numbers.

**Recruitment pages (admin and HR):** there is ONE board page, `components/Recruitment/RecruitmentPage.jsx` (board, stat cards, filters, move stage), and ONE form page, `components/Recruitment/AddCandidatePage.jsx` (its own route, like Add user). The page files in `pages/admin/` and `pages/hr/` (`AdminRecruitment`, `HrRecruitment`, `AdminAddCandidate`, `HrAddCandidate`) only render them with that portal's links, so change the pages there, never in the route files. Candidates come from `RecruitmentService` (`getRecruitmentCandidates`, `createCandidate`, `updateCandidateStage`); every change is written to the activity log.

**One page for two portals:** when two roles see the same screen with the same actions, build it once in `components/<Folder>/` and render it from each portal's page file (as Recruitment does). When the actions differ, keep separate pages and share the parts: Admin → Users (add, edit, delete, status) and HR → People (view only) both use `DataTable`, `Avatar` and `RoleChip`.

**WhatsApp number:** always import it from `src/constants/contact.js`:
- `whatsappLink(message)` builds the wa.me link (the message is optional and pre-filled in the chat)
- `WHATSAPP_DISPLAY` is the number as shown on screen ("0324 9351851")
- `WHATSAPP_NUMBER` is the raw number, if you ever need it

To change the number, edit that one file (or set `VITE_UDEVS_WHATSAPP_NUMBER` in a `.env` file).

Icons: use Font Awesome 6 classes (`fa-solid fa-plus`, `fa-solid fa-pen`, `fa-brands fa-whatsapp`).
They are already installed.

---

## 7. Other UI kit classes

| Class | What it does |
|---|---|
| `chip chip-success` / `chip-warning` / `chip-info` / `chip-danger` / `chip-muted` | Small coloured label. Prefer `<StatusChip>` (or `<StatusMenu>` to change it). Which status gets which colour is in `components/common/statusColors.js`: add new statuses there, not in pages |
| `tag-pill` | Small pill tag, e.g. "New" or "Developer demo" |
| `field-box` + `field-label` | Input with the small cyan label inside (FormField does this for you) |
| `upload-box` | Dashed upload area (UploadBox does this for you) |
| `card-accent` | Ocean top border on a card |
| `stat-card`, `stat-value`, `stat-label` | Stat card parts (StatCard does this for you) |
| `seg-control` | Present / Late / Absent buttons (AttendanceToggle does this for you) |
| `panel-gradient` | Blue gradient panel with white text (banners, posters) |
| `panel-dashed` | Dashed placeholder panel |
| `text-caption` | Small grey caption text |
| `udevs-toolbar` | Right-aligned row of filters above a table (wraps on phones) |
| `udevs-tool-btn` | Toolbar button in the input style (e.g. Filters). Add `is-icon` for a square icon-only button (e.g. reset) |
| `udevs-tool-badge` | Small pill inside a toolbar button showing the active filter |
| `udevs-tool-menu` | Themed menu for a React-Bootstrap `Dropdown.Menu` (Filters, StatusMenu) |
| `udevs-filter-panel` | Add to `udevs-tool-menu` when the Filters menu holds `SelectInput`s (Users). Use `<Dropdown autoClose="outside">` so picking a value keeps it open |
| `udevs-search` | Search box above a table: `<label className="udevs-search"><i className="fa-solid fa-magnifying-glass" /><input type="search" … /></label>` |
| `udevs-icon-btn` | 32px square icon button for table actions. View: plain (grey). Edit: add `is-primary` (blue). Delete: add `is-danger` (red) |
| `att-mark is-present` / `is-late` / `is-absent` / `is-none` | P / L / A box for attendance reports (`is-none` = no class) |

### Filter toolbar above a table (copy this)

Same layout as Admin → Attendance: compact class and date pickers, a Filters menu and a reset button.

```jsx
import { Dropdown } from 'react-bootstrap';
import { DatePickerInput, SelectInput } from '../../components/common';

<div className="udevs-toolbar mb-3">
    <SelectInput size="sm" label="Select class" name="classCode" value={classCode} options={CLASS_OPTIONS} onChange={setClassCode} />
    <DatePickerInput size="sm" label="Select date" name="date" value={date} onChange={setDate} />
    <Dropdown align="end">
        <Dropdown.Toggle as="button" type="button" className="udevs-tool-btn">
            <i className="fa-solid fa-sliders" /> Filters
        </Dropdown.Toggle>
        <Dropdown.Menu className="udevs-tool-menu">
            <Dropdown.Item as="button" type="button" onClick={() => setView('weekly')}>Weekly</Dropdown.Item>
        </Dropdown.Menu>
    </Dropdown>
    <button type="button" className="udevs-tool-btn is-icon" aria-label="Reset filters" onClick={reset}>
        <i className="fa-solid fa-rotate-left" />
    </button>
</div>
```

### Table actions and a status you can change (copy this)

Same as Admin → Users: a Status column with `StatusMenu`, and an Actions column with icon buttons.

```jsx
{ key: 'status', title: 'Status', render: (u) => (
    <StatusMenu status={u.status} options={['active', 'inactive']} onChange={(s) => changeStatus(u, s)} />
) },
{ key: 'actions', title: 'Actions', className: 'text-end', render: (u) => (
    <div className="d-inline-flex gap-1">
        <button type="button" className="udevs-icon-btn" title="View" aria-label={`View ${u.name}`} onClick={() => view(u)}>
            <i className="fa-regular fa-eye" />
        </button>
        <button type="button" className="udevs-icon-btn is-primary" title="Edit" aria-label={`Edit ${u.name}`} onClick={() => edit(u)}>
            <i className="fa-solid fa-pen" />
        </button>
        <button type="button" className="udevs-icon-btn is-danger" title="Delete" aria-label={`Delete ${u.name}`} onClick={() => remove(u)}>
            <i className="fa-regular fa-trash-can" />
        </button>
    </div>
) },
```

Confirm before anything destructive (deactivate, delete) with SweetAlert inside the handler.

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
Admin, HR, Instructor, Student or Customer. The menu and the allowed routes change; the role itself is shown on the Settings / Profile page.

It only shows in `npm run dev` and only when no real login role exists.

---

## 11. Git workflow

1. Always start from the latest `staging`: `git checkout staging` then `git pull origin staging`.
2. Make a branch for your page: `git checkout -b feature/<page-name>` (e.g. `feature/admin-courses`).
3. Small commits with clear names, e.g. `Add admin courses table`.
4. Before opening the PR, bring in the latest staging: `git pull origin staging`, fix any conflicts, run the app.
5. Push your branch and open a **PR into `staging`**. Ayesha or Muneeb reviews and merges it.
6. Never commit straight to `staging` or `main`. Never commit `.env`, keys or passwords.

---

## 12. Checklist before you open a PR

- [ ] The page matches the design slide (colours, radius, spacing).
- [ ] Only classes and components from this guide. No new hardcoded colours.
- [ ] I only changed my own page file (and its own folder in `components/`).
- [ ] Internal links use `Link` / `useNavigate` with `ROUTES`. No `<a href>` for internal pages.
- [ ] Static data matches the design; when the API is ready, data comes through service → action → reducer → selector.
- [ ] Loading, empty and error states work.
- [ ] Works in dark mode and on a phone-width window.
- [ ] `npx eslint <your files>` shows no errors (the `react/prop-types` warning can be ignored for now).
- [ ] No `console.log` left behind.
