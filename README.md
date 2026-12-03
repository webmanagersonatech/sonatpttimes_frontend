# TPT Times – Frontend

Next.js (pages router) + TypeScript + Tailwind, organised like the LOS frontend.
Replaces the old Angular app.

```
tpt-frontend/
├─ pages/
│  ├─ index.tsx                    # Latest circulars
│  ├─ birthday-wishes.tsx          # today's birthdays + popup
│  ├─ work-anniversaries.tsx       # today's work anniversaries + popup
│  ├─ archive/[year]/[month].tsx
│  ├─ login.tsx
│  └─ admin/
│     ├─ circulars/{index,add,[id]}.tsx
│     ├─ birthday-wishes/{index,add,[id]}.tsx
│     └─ work-anniversaries/{index,add,[id]}.tsx
├─ layouts/        # PublicLayout, AdminLayout (token guard)
├─ components/     # Topbar, Sidebar, AdminSidebar, Drawer, FilterBar, CircularCard, WishCard, WishPopup (shared by birthdays + anniversaries),
│  │               # Pagination, DateRangeFields, Modal, ConfirmModal, Footer
│  └─ forms/       # CircularForm, BirthdayWishForm, WorkAnniversaryForm
├─ api/lib/        # apiClient.ts (axios) + request/{auth,circular,birthdayWish,workAnniversary}Request.ts
├─ utils/          # format, files, useDebounce, usePaginatedList
├─ styles/globals.css
└─ public/         # images, favicon, Base Neue font
```

## Run

```bash
npm install
# .env -> NEXT_PUBLIC_API_URL=http://localhost:4000/api
npm run dev        # http://localhost:3000
npm run build && npm start
```

The backend must allow this origin in its `FRONTEND_URL`.

## Old Angular URLs still work (redirects in `next.config.js`)

| Old | New |
|---|---|
| `/latest-circulars` | `/` |
| `/all-circulars/:year/:month` | `/archive/:year/:month` |
| `/auth/login` | `/login` |
| `/admin/add-circular` | `/admin/circulars/add` |
| `/admin/update-circular/:id` | `/admin/circulars/:id` |
| `/birthday-bash` | `/birthday-wishes` |
| `/admin/add-birthday-bash` | `/admin/birthday-wishes/add` |
| `/admin/update-birthday-bash/:id` | `/admin/birthday-wishes/:id` |
