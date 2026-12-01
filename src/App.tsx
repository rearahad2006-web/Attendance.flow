import { useEffect, useState } from 'react';
import { CalendarDays, CircleUser } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { AppProvider } from './store/AppContext';
import { DashboardPage } from './pages/DashboardPage';
import { StudentsPage } from './pages/StudentsPage';
import { ClassesPage } from './pages/ClassesPage';
import { AttendancePage } from './pages/AttendancePage';
import { VerificationPage } from './pages/VerificationPage';
import { ParentCallsPage } from './pages/ParentCallsPage';
import { ReportsPage } from './pages/ReportsPage';
import { StaffPage } from './pages/StaffPage';
import { SettingsPage } from './pages/SettingsPage';

const PAGE_TITLES: Record<string, string> = {
  dashboard: 'Dashboard',
  students: 'Students',
  classes: 'Classes & Sections',
  attendance: 'Attendance',
  verification: 'Absence Verification',
  calls: 'Parent Calls',
  reports: 'Reports',
  staff: 'Staff Management',
  settings: 'Settings',
};

const PAGES: Record<string, () => JSX.Element> = {
  dashboard: DashboardPage,
  students: StudentsPage,
  classes: ClassesPage,
  attendance: AttendancePage,
  verification: VerificationPage,
  calls: ParentCallsPage,
  reports: ReportsPage,
  staff: StaffPage,
  settings: SettingsPage,
};

export default function App() {
  const [active, setActive] = useState('dashboard');
  const Page = PAGES[active] ?? DashboardPage;

  const [today, setToday] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setToday(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);
  const dateLabel = today.toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <AppProvider>
      <div className="min-h-screen bg-slate-100">
        <Sidebar active={active} onNavigate={setActive} />
        <div className="flex min-h-screen flex-col lg:pl-64">
          <header className="sticky top-0 z-20 hidden items-center justify-between border-b border-slate-200 bg-white/90 px-8 py-3.5 backdrop-blur lg:flex">
            <div>
              <p className="text-sm font-semibold text-slate-900">{PAGE_TITLES[active]}</p>
              <p className="text-xs text-slate-500">Greenwood International Academy</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-600/20">
                Demo Mode — Sample Data
              </span>
              <div className="hidden items-center gap-2 text-xs text-slate-500 xl:flex">
                <CalendarDays className="h-4 w-4" /> {dateLabel}
              </div>
              <div className="flex items-center gap-2">
                <CircleUser className="h-8 w-8 text-slate-300" />
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-slate-900">Laura Bennett</p>
                  <p className="text-xs text-slate-500">Attendance Staff</p>
                </div>
              </div>
            </div>
          </header>
          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <Page />
          </main>
        </div>
      </div>
    </AppProvider>
  );
}
