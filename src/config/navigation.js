import {
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  ClipboardCheck,
  FileBarChart2,
  GraduationCap,
  LayoutDashboard,
  ReceiptText,
  Settings,
  UserCheck,
  UserPlus,
  Users,
  UsersRound,
} from 'lucide-react'

const allRoles = [
  'super-admin',
  'management',
  'hod',
  'teacher',
  'student',
  'parent',
  'accountant',
  'exam-officer',
  'admission-staff',
  'librarian',
]

export const navGroups = [
  {
    group: 'Overview',
    items: [
      {
        label: 'Dashboard',
        path: '/dashboard',
        icon: LayoutDashboard,
        roles: allRoles,
      },
    ],
  },
  {
    group: 'Academics',
    items: [
      { label: 'Students', path: '/students', icon: Users, roles: ['super-admin', 'management', 'hod', 'teacher', 'admission-staff'] },
      { label: 'Teachers', path: '/teachers', icon: UserCheck, roles: ['super-admin', 'management', 'hod'] },
      { label: 'Departments', path: '/departments', icon: Building2, roles: ['super-admin', 'management', 'hod'] },
      { label: 'Classes', path: '/classes', icon: UsersRound, roles: ['super-admin', 'management', 'hod', 'teacher', 'student', 'parent'] },
      { label: 'Subjects', path: '/subjects', icon: BookOpen, roles: ['super-admin', 'management', 'hod', 'teacher', 'student', 'parent'] },
      { label: 'Attendance', path: '/attendance', icon: ClipboardCheck, roles: ['super-admin', 'management', 'hod', 'teacher', 'student', 'parent'] },
      { label: 'Exams', path: '/exams', icon: GraduationCap, roles: ['super-admin', 'management', 'hod', 'teacher', 'exam-officer', 'student', 'parent'] },
      { label: 'Results', path: '/results', icon: FileBarChart2, roles: ['super-admin', 'management', 'hod', 'teacher', 'exam-officer', 'student', 'parent'] },
    ],
  },
  {
    group: 'Operations',
    items: [
      { label: 'Fees', path: '/fees', icon: ReceiptText, roles: ['super-admin', 'management', 'accountant', 'parent'] },
      { label: 'Admissions', path: '/admissions', icon: UserPlus, roles: ['super-admin', 'management', 'admission-staff'] },
      { label: 'Reports & Analytics', path: '/reports', icon: Briefcase, roles: ['super-admin', 'management', 'hod', 'accountant', 'exam-officer'] },
    ],
  },
  {
    group: 'Communication',
    items: [
      { label: 'Announcements', path: '/announcements', icon: Bell, roles: allRoles },
    ],
  },
  {
    group: 'System',
    items: [
      { label: 'Settings', path: '/settings', icon: Settings, roles: allRoles },
    ],
  },
]

export const routeLabelMap = Object.fromEntries(
  navGroups.flatMap((group) => group.items.map((item) => [item.path, item.label])),
)
