# SafeHer – National Women and Youth Empowerment Platform

A React + Vite frontend demonstration for the SafeHer Ethiopian women and youth empowerment concept.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## Main features in this version

- SafeHer brand image used in the shared brand component and favicon.
- Public landing page and role-based demo sign-in.
- Student dashboard and protected application routes.
- Ten selectable language options: English, Amharic, Afaan Oromo, Tigrinya, Somali, Afar, Sidama, Wolaytta, Gamo and Gurage. English is the fallback; several regional-language strings are starter translations and need native-speaker review before public launch.
- Community posts with JPG/PNG/WEBP image attachment, comments, reporting, and mentor/admin moderation demonstrations.
- Scholarship criteria comparison using study level, GPA, field, department and university; official provider links are shown when the demo criteria match.
- Admin-only scholarship listing controls.
- My Learning university selector and department-based sample learning paths.
- Super Admin demonstration dashboard with demo user role/status controls.
- Logout confirmation and role-based frontend route guards.

## Important data notes

- The university selector currently uses the 46 university names listed on the Ethiopian Ministry of Education's current university directory page. The department and course records in this prototype are illustrative, not verified university catalogues. Do not describe these institutions as SafeHer-integrated unless formal integration has occurred.
- Scholarship dates and eligibility rules must be checked on the official provider pages. The prototype compares only the criteria stored in its local sample data and cannot decide admission or award outcomes.
- Community posts, comments, uploaded images, preferences and demo account state are stored in this browser only. They are not shared across users or devices.

## Security and production limitations

This is a frontend-only demonstration. localStorage is not secure storage. Demo role selection and route guards can be modified by a user in their browser. Do not use this build to collect real protection reports, sensitive personal information, or to administer real accounts. A production launch needs a secure backend, database, server-side authorization, privacy controls, audit logs, and professionally reviewed translations.
