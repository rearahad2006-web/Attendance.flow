import { ShieldCheck, PhoneCall, ClipboardCheck, ShieldAlert } from 'lucide-react';
import { Card, CardHeader, TableWrap, Td, Th } from '../components/ui';
import { PageHeader } from '../components/Sidebar';
import { useApp } from '../store/AppContext';
import type { StaffRole, StaffStatus } from '../types';

function RoleBadge({ role }: { role: StaffRole }) {
  const map = {
    'Attendance Staff': { icon: ClipboardCheck, cls: 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20' },
    'Classroom Verifier': { icon: ShieldCheck, cls: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20' },
    'Call Centre Operator': { icon: PhoneCall, cls: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20' },
    'Administrator': { icon: ShieldAlert, cls: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-500/20' },
  } as const;
  const { icon: Icon, cls } = map[role];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>
      <Icon className="h-3.5 w-3.5" /> {role}
    </span>
  );
}

function StaffStatusBadge({ status }: { status: StaffStatus }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${status === 'active' ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20' : 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20'}`}>
      {status === 'active' ? 'Active' : 'On Leave'}
    </span>
  );
}

export function StaffPage() {
  const { staff } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader title="Staff Management" subtitle="Team members and their workflow responsibilities." />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <ClipboardCheck className="h-5 w-5 text-blue-600" />
            <h3 className="text-sm font-semibold text-slate-900">Attendance Staff</h3>
          </div>
          <p className="mt-2 text-sm text-slate-500">Mark students present or absent before the daily deadline.</p>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h3 className="text-sm font-semibold text-slate-900">Classroom Verifier</h3>
          </div>
          <p className="mt-2 text-sm text-slate-500">Confirms absence candidates directly from the classroom.</p>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <PhoneCall className="h-5 w-5 text-amber-600" />
            <h3 className="text-sm font-semibold text-slate-900">Call Centre Operator</h3>
          </div>
          <p className="mt-2 text-sm text-slate-500">Contacts parents of students with verified absences.</p>
        </Card>
      </div>

      <Card>
        <CardHeader title="Team Directory" subtitle={`${staff.length} staff members`} />
        <TableWrap>
          <thead className="bg-slate-50">
            <tr>
              <Th>Name</Th>
              <Th>Role</Th>
              <Th>Email</Th>
              <Th>Phone</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {staff.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50">
                <Td className="font-medium text-slate-900">{s.name}</Td>
                <Td><RoleBadge role={s.role} /></Td>
                <Td className="text-slate-600">{s.email}</Td>
                <Td className="font-mono text-xs">{s.phone}</Td>
                <Td><StaffStatusBadge status={s.status} /></Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </Card>
    </div>
  );
}
