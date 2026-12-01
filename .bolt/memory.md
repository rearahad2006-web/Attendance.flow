# Project memory

## Product intent & audience

- AcademyFlow – Smart Attendance Management System; academy/school attendance workflow tool.
- Phase 1 only: self-contained frontend UI prototype with in-memory state; no backend, no Firebase/Supabase, no paid services, no external database.
- Audience: attendance staff, classroom verifiers, call-centre operators, academy admins.
- Core production workflow reflected in UI: staff marks attendance → unmarked students become absent candidates after deadline → classroom verifier confirms status → only verified absences become parent call jobs → call-centre operator manages jobs.
- All data is clearly demo/sample data; no fake production backend.

## Brand personality & voice

- Professional, modern, polished, premium academy dashboard.
- Clear and trustworthy; avoids playful or casual tone.
- UI labels are plain and operational (e.g. "Verify Present", "Mark All Present").

## Visual design & UX direction

- Light/white background with dark navy text and blue accents.
- Dark navy sidebar; responsive (laptop/tablet/mobile) with sidebar collapsing to a drawer on mobile.
- Reusable UI building blocks: cards, tables, status badges, stat cards, filters, forms.
- Clear typography hierarchy; professional spacing.
- Every nav item opens a full page (no placeholder pages, no broken buttons).
- Interactions must work in-frontend: search, filters, forms, status toggles, CSV export, editable attendance before submission.
- Lucide React icons used throughout (no other icon/theme packages).
- Prefer reusable components and modular files; keep code clean and easy to extend.

## Decisions, constraints & rationale

- Stack: Vite + React + JSX + Tailwind CSS + lucide-react; no extra UI packages.
- Path alias `@/` maps to `src/`; imports use `@/`, not deep relative paths.
- State is held in-memory via a shared app store (no persistence).
- Pages implemented: Dashboard, Students, Classes & Sections, Attendance, Absence Verification, Parent Calls, Reports, Staff Management, Settings.
- Dashboard: stat cards (Total Students, Present Today, Absent Today, Attendance %), today's overview, recent activity; demo-data banner shown.
- Students: searchable/paginated table, class/section/status filters, Add Student form with roll-number duplicate check.
- Attendance: date/class/section selectors, per-student Present/Absent marking, Mark All Present, live counts, submission blocked until all marked.
- Absence Verification: absentees queued with Verify Present/Verify Absent actions that update UI.
- Parent Calls: demo call jobs (pending, calling, completed, no-answer) with attempts, notes, search/filter; no real calls.
- Reports: weekly trend, per-class attendance table, CSV export.
- Staff Management & Settings (deadline, grace period, calling hours, max attempts) implemented as full pages.
- Do not redesign/replace project structure unnecessarily in future updates; do not add unnecessary features.

## Open questions & assumptions

- Assumption: all data remains sample/demo in Phase 1; persistence and real backend are future phases.
- Assumption: production workflow timing (attendance deadline, grace period) is configurable via Settings but not yet enforced.
- Assumption: role-based access (staff/verifier/operator) is represented by pages/features, not by enforced auth in Phase 1.
- Open: whether Phase 2 will introduce real auth, persistence, and backend integration.