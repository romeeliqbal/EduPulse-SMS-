export const roles = [
  { id: 'super-admin', label: 'Super Admin / Admin' },
  { id: 'management', label: 'Management / Principal' },
  { id: 'hod', label: 'Head of Department' },
  { id: 'teacher', label: 'Teacher' },
  { id: 'student', label: 'Student' },
  { id: 'parent', label: 'Parent' },
  { id: 'accountant', label: 'Accountant' },
  { id: 'exam-officer', label: 'Exam Officer' },
  { id: 'admission-staff', label: 'Admission Staff' },
  { id: 'librarian', label: 'Librarian' },
]

export const departments = [
  { id: 'dep-sci', name: 'Science', head: 'Ayesha Khan', activeStudents: 214 },
  { id: 'dep-art', name: 'Arts', head: 'Hina Shafiq', activeStudents: 161 },
  { id: 'dep-com', name: 'Commerce', head: 'Bilal Aslam', activeStudents: 143 },
]

export const classes = [
  { id: 'cls-9a', name: 'Class 9-A', departmentId: 'dep-sci', room: 'A-14', strength: 42 },
  { id: 'cls-10b', name: 'Class 10-B', departmentId: 'dep-sci', room: 'A-19', strength: 39 },
  { id: 'cls-1com', name: '1st Year Commerce', departmentId: 'dep-com', room: 'C-04', strength: 46 },
]

export const teachers = [
  { id: 't-01', name: 'Sana Tariq', departmentId: 'dep-sci', subject: 'Biology', status: 'Active' },
  { id: 't-02', name: 'Usman Khalid', departmentId: 'dep-com', subject: 'Accounting', status: 'Active' },
  { id: 't-03', name: 'Marium Iqbal', departmentId: 'dep-art', subject: 'Pakistan Studies', status: 'On Leave' },
]

export const students = [
  { id: 'st-001', name: 'Ali Raza', classId: 'cls-9a', attendance: '93%', grade: 'A', status: 'Active' },
  { id: 'st-002', name: 'Fatima Noor', classId: 'cls-10b', attendance: '90%', grade: 'A-', status: 'Active' },
  { id: 'st-003', name: 'Hassan Qureshi', classId: 'cls-1com', attendance: '84%', grade: 'B+', status: 'At Risk' },
]

export const exams = [
  { id: 'ex-1', exam: 'Mid Term', classId: 'cls-9a', subject: 'Biology', date: '2026-09-10', status: 'Scheduled' },
  { id: 'ex-2', exam: 'Monthly Test', classId: 'cls-10b', subject: 'Chemistry', date: '2026-08-25', status: 'Scheduled' },
  { id: 'ex-3', exam: 'Unit Test', classId: 'cls-1com', subject: 'Accounting', date: '2026-08-20', status: 'Completed' },
]

export const results = [
  { id: 'rs-1', student: 'Ali Raza', exam: 'Unit Test', marks: 84, percentage: '84%', grade: 'A', outcome: 'Pass' },
  { id: 'rs-2', student: 'Fatima Noor', exam: 'Unit Test', marks: 76, percentage: '76%', grade: 'B+', outcome: 'Pass' },
  { id: 'rs-3', student: 'Hassan Qureshi', exam: 'Unit Test', marks: 48, percentage: '48%', grade: 'D', outcome: 'Pass' },
]

export const feeRecords = [
  { id: 'fee-1', student: 'Ali Raza', cycle: 'Aug 2026', amount: 'PKR 8,500', status: 'Paid' },
  { id: 'fee-2', student: 'Fatima Noor', cycle: 'Aug 2026', amount: 'PKR 8,500', status: 'Pending' },
  { id: 'fee-3', student: 'Hassan Qureshi', cycle: 'Aug 2026', amount: 'PKR 9,200', status: 'Overdue' },
]

export const admissions = [
  { id: 'adm-1', applicant: 'Aiman Malik', applyingFor: 'Class 9', submittedOn: '2026-08-10', status: 'Review' },
  { id: 'adm-2', applicant: 'Saad Rehman', applyingFor: 'Class 8', submittedOn: '2026-08-12', status: 'Shortlisted' },
]

export const announcements = [
  {
    id: 'ann-1',
    title: 'Monthly Parent Meeting',
    audience: 'Parents',
    date: '2026-08-23',
    status: 'Published',
  },
  {
    id: 'ann-2',
    title: 'Science Fair Registration',
    audience: 'Students & Teachers',
    date: '2026-08-28',
    status: 'Draft',
  },
]

export const attendanceOverview = [
  { className: 'Class 9-A', percentage: 95 },
  { className: 'Class 10-B', percentage: 91 },
  { className: '1st Year Commerce', percentage: 87 },
]

const classLookup = Object.fromEntries(classes.map((item) => [item.id, item.name]))
const departmentLookup = Object.fromEntries(departments.map((item) => [item.id, item.name]))

export const moduleData = {
  students: {
    title: 'Students',
    description: 'Manage active student records, class allocations, and academic progress snapshots.',
    actionLabel: 'Add student',
    columns: ['Student', 'Class', 'Attendance', 'Grade', 'Status'],
    rows: students.map((student) => [student.name, classLookup[student.classId], student.attendance, student.grade, student.status]),
  },
  teachers: {
    title: 'Teachers',
    description: 'Track faculty roster, assigned departments, and teaching availability.',
    actionLabel: 'Add teacher',
    columns: ['Teacher', 'Department', 'Subject', 'Status'],
    rows: teachers.map((teacher) => [teacher.name, departmentLookup[teacher.departmentId], teacher.subject, teacher.status]),
  },
  departments: {
    title: 'Departments',
    description: 'Maintain departmental hierarchy and active student distribution.',
    actionLabel: 'Add department',
    columns: ['Department', 'Head', 'Active Students'],
    rows: departments.map((department) => [department.name, department.head, department.activeStudents]),
  },
  classes: {
    title: 'Classes',
    description: 'Monitor class sections, assigned rooms, and enrolled strength.',
    actionLabel: 'Add class',
    columns: ['Class', 'Department', 'Room', 'Strength'],
    rows: classes.map((classRoom) => [classRoom.name, departmentLookup[classRoom.departmentId], classRoom.room, classRoom.strength]),
  },
  subjects: {
    title: 'Subjects',
    description: 'Subjects align with departmental curriculum and class scheduling.',
    actionLabel: 'Assign subject',
    columns: ['Subject', 'Department', 'Assigned Teacher'],
    rows: [
      ['Biology', 'Science', 'Sana Tariq'],
      ['Accounting', 'Commerce', 'Usman Khalid'],
      ['Pakistan Studies', 'Arts', 'Marium Iqbal'],
    ],
  },
  attendance: {
    title: 'Attendance',
    description: 'Daily attendance tracking with class-wise trend visibility.',
    actionLabel: 'Mark attendance',
    columns: ['Class', 'Present %'],
    rows: attendanceOverview.map((entry) => [entry.className, `${entry.percentage}%`]),
  },
  exams: {
    title: 'Exams',
    description: 'Centralize examination schedules and status updates.',
    actionLabel: 'Schedule exam',
    columns: ['Exam', 'Class', 'Subject', 'Date', 'Status'],
    rows: exams.map((exam) => [exam.exam, classLookup[exam.classId], exam.subject, exam.date, exam.status]),
  },
  results: {
    title: 'Results',
    description: 'Review marks, percentages, grades, and pass/fail outcomes.',
    actionLabel: 'Publish result',
    columns: ['Student', 'Exam', 'Marks', 'Percentage', 'Grade', 'Outcome'],
    rows: results.map((result) => [result.student, result.exam, result.marks, result.percentage, result.grade, result.outcome]),
  },
  fees: {
    title: 'Fees',
    description: 'View fee collection cycle status and pending dues.',
    actionLabel: 'Record payment',
    columns: ['Student', 'Billing Cycle', 'Amount', 'Status'],
    rows: feeRecords.map((record) => [record.student, record.cycle, record.amount, record.status]),
  },
  admissions: {
    title: 'Admissions',
    description: 'Handle incoming applications and admission pipeline updates.',
    actionLabel: 'New application',
    columns: ['Applicant', 'Applying For', 'Submitted On', 'Status'],
    rows: admissions.map((record) => [record.applicant, record.applyingFor, record.submittedOn, record.status]),
  },
  announcements: {
    title: 'Announcements',
    description: 'Create and publish school-wide communication notices.',
    actionLabel: 'Create announcement',
    columns: ['Title', 'Audience', 'Date', 'Status'],
    rows: announcements.map((item) => [item.title, item.audience, item.date, item.status]),
  },
  reports: {
    title: 'Reports & Analytics',
    description: 'A controlled space for upcoming performance and operations reporting modules.',
    actionLabel: 'Generate report',
    columns: [],
    rows: [],
  },
}

export const dashboardKpisByRole = {
  default: [
    { title: 'Active Students', value: '518', trend: '+12 this month' },
    { title: 'Teachers On Duty', value: '42', trend: '3 on leave' },
    { title: 'Attendance Today', value: '91%', trend: '+2% vs last week' },
    { title: 'Fees Collected (Month)', value: 'PKR 3.4M', trend: '86% target achieved' },
  ],
  student: [
    { title: 'Attendance', value: '93%', trend: 'Above class average' },
    { title: 'Last Test Marks', value: '84/100', trend: 'Grade A' },
    { title: 'Assignments Due', value: '2', trend: '1 due tomorrow' },
    { title: 'Announcements', value: '4', trend: '2 unread' },
  ],
  parent: [
    { title: 'Child Attendance', value: '90%', trend: 'Consistent this week' },
    { title: 'Latest Result', value: '76%', trend: 'Grade B+' },
    { title: 'Fee Status', value: 'Pending', trend: 'Due by 25 Aug' },
    { title: 'School Notices', value: '3', trend: '1 urgent notice' },
  ],
}
