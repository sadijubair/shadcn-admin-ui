export interface User {
  id: string
  name: string
  email: string
  role: string
  status: "active" | "inactive"
  createdAt: string
}

export const users: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    status: "active",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    role: "User",
    status: "active",
    createdAt: "2024-01-20",
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "User",
    status: "inactive",
    createdAt: "2024-02-01",
  },
  {
    id: "4",
    name: "Alice Brown",
    email: "alice@example.com",
    role: "Editor",
    status: "active",
    createdAt: "2024-02-05",
  },
  {
    id: "5",
    name: "Charlie Wilson",
    email: "charlie@example.com",
    role: "User",
    status: "active",
    createdAt: "2024-02-10",
  },
  {
    id: "6",
    name: "Diana Davis",
    email: "diana@example.com",
    role: "Editor",
    status: "active",
    createdAt: "2024-02-12",
  },
  {
    id: "7",
    name: "Eve Martinez",
    email: "eve@example.com",
    role: "User",
    status: "inactive",
    createdAt: "2024-02-15",
  },
  {
    id: "8",
    name: "Frank Garcia",
    email: "frank@example.com",
    role: "User",
    status: "active",
    createdAt: "2024-02-18",
  },
]

export const stats = [
  {
    title: "Total Users",
    value: "2,345",
    description: "+12% from last month",
  },
  {
    title: "Active Users",
    value: "1,892",
    description: "+8% from last month",
  },
  {
    title: "New Signups",
    value: "234",
    description: "+23% from last month",
  },
  {
    title: "Revenue",
    value: "$45,231",
    description: "+15% from last month",
  },
]

export const chartData = [
  { name: "Jan", value: 400 },
  { name: "Feb", value: 300 },
  { name: "Mar", value: 600 },
  { name: "Apr", value: 800 },
  { name: "May", value: 500 },
  { name: "Jun", value: 700 },
]

export interface Teacher {
  id: string
  name: string
  email: string
  designation: string
  phone: string
  status: "active" | "inactive"
  registeredAt: string
}

export const teachers: Teacher[] = [
  {
    id: "T001",
    name: "Dr. Sarah Ahmed",
    email: "sarah.ahmed@example.com",
    designation: "Mathematics Teacher",
    phone: "01712345678",
    status: "active",
    registeredAt: "2020-03-15",
  },
  {
    id: "T002",
    name: "Mohammad Rahman",
    email: "mohammad.rahman@example.com",
    designation: "Physics Teacher",
    phone: "01823456789",
    status: "active",
    registeredAt: "2019-08-20",
  },
  {
    id: "T003",
    name: "Fatima Khan",
    email: "fatima.khan@example.com",
    designation: "English Teacher",
    phone: "01934567890",
    status: "active",
    registeredAt: "2021-01-10",
  },
  {
    id: "T004",
    name: "Abdul Karim",
    email: "abdul.karim@example.com",
    designation: "Chemistry Teacher",
    phone: "01645678901",
    status: "active",
    registeredAt: "2018-06-25",
  },
  {
    id: "T005",
    name: "Ayesha Begum",
    email: "ayesha.begum@example.com",
    designation: "Biology Teacher",
    phone: "01756789012",
    status: "inactive",
    registeredAt: "2022-02-14",
  },
  {
    id: "T006",
    name: "Hassan Ali",
    email: "hassan.ali@example.com",
    designation: "Computer Science Teacher",
    phone: "01867890123",
    status: "active",
    registeredAt: "2023-05-01",
  },
  {
    id: "T007",
    name: "Nadia Islam",
    email: "nadia.islam@example.com",
    designation: "Bangla Teacher",
    phone: "01978901234",
    status: "active",
    registeredAt: "2020-09-12",
  },
  {
    id: "T008",
    name: "Rashid Hossain",
    email: "rashid.hossain@example.com",
    designation: "History Teacher",
    phone: "01589012345",
    status: "active",
    registeredAt: "2021-07-08",
  },
]

export interface Staff {
  id: string
  name: string
  email: string
  designation: string
  phone: string
  status: "active" | "inactive"
  registeredAt: string
}

export const staffs: Staff[] = [
  {
    id: "S001",
    name: "Ahmed Kamal",
    email: "ahmed.kamal@example.com",
    designation: "Office Manager",
    phone: "01712345001",
    status: "active",
    registeredAt: "2019-04-10",
  },
  {
    id: "S002",
    name: "Sultana Begum",
    email: "sultana.begum@example.com",
    designation: "Accountant",
    phone: "01823456002",
    status: "active",
    registeredAt: "2020-07-22",
  },
  {
    id: "S003",
    name: "Mizanur Rahman",
    email: "mizanur.rahman@example.com",
    designation: "Librarian",
    phone: "01934567003",
    status: "active",
    registeredAt: "2021-03-18",
  },
  {
    id: "S004",
    name: "Shireen Akter",
    email: "shireen.akter@example.com",
    designation: "Lab Assistant",
    phone: "01645678004",
    status: "active",
    registeredAt: "2022-01-05",
  },
  {
    id: "S005",
    name: "Rafiqul Islam",
    email: "rafiqul.islam@example.com",
    designation: "Maintenance Supervisor",
    phone: "01756789005",
    status: "active",
    registeredAt: "2018-09-30",
  },
  {
    id: "S006",
    name: "Nasima Khatun",
    email: "nasima.khatun@example.com",
    designation: "Office Assistant",
    phone: "01867890006",
    status: "inactive",
    registeredAt: "2023-02-14",
  },
  {
    id: "S007",
    name: "Kamal Hossain",
    email: "kamal.hossain@example.com",
    designation: "IT Support",
    phone: "01978901007",
    status: "active",
    registeredAt: "2020-11-20",
  },
  {
    id: "S008",
    name: "Rehana Parvin",
    email: "rehana.parvin@example.com",
    designation: "Receptionist",
    phone: "01589012008",
    status: "active",
    registeredAt: "2021-08-16",
  },
]

export interface Notice {
  id: string
  title: string
  description: string
  priority: "high" | "medium" | "low"
  postedBy: string
  status: "active" | "inactive"
  publishedDate: string
}

export const notices: Notice[] = [
  {
    id: "N001",
    title: "School Reopening After Winter Break",
    description: "The school will reopen on January 15, 2026 after the winter break. Classes will resume as per the regular schedule.",
    priority: "high",
    postedBy: "Principal Office",
    status: "active",
    publishedDate: "2026-01-05",
  },
  {
    id: "N002",
    title: "Examination Schedule Released",
    description: "The final examination schedule for all classes has been released. Students can check the schedule on the notice board.",
    priority: "high",
    postedBy: "Examination Department",
    status: "active",
    publishedDate: "2026-01-20",
  },
  {
    id: "N003",
    title: "Library Hours Extended",
    description: "Library hours have been extended during exam period. Now open from 8 AM to 8 PM on weekdays.",
    priority: "medium",
    postedBy: "Library Department",
    status: "active",
    publishedDate: "2026-01-25",
  },
  {
    id: "N004",
    title: "Parent-Teacher Meeting",
    description: "Monthly parent-teacher meeting scheduled for February 10, 2026. All parents are requested to attend.",
    priority: "medium",
    postedBy: "Administration",
    status: "active",
    publishedDate: "2026-02-01",
  },
  {
    id: "N005",
    title: "Sports Equipment Maintenance",
    description: "Sports facilities will be closed for maintenance from February 15-17, 2026.",
    priority: "low",
    postedBy: "Sports Department",
    status: "inactive",
    publishedDate: "2026-02-05",
  },
]

export interface Announcement {
  id: string
  title: string
  description: string
  priority: "high" | "medium" | "low"
  targetAudience: string
  status: "active" | "inactive"
  publishedDate: string
}

export const announcements: Announcement[] = [
  {
    id: "A001",
    title: "New Scholarship Program Launched",
    description: "A new merit-based scholarship program for students with excellent academic performance. Application deadline: March 1, 2026.",
    priority: "high",
    targetAudience: "All Students",
    status: "active",
    publishedDate: "2026-01-10",
  },
  {
    id: "A002",
    title: "School Website Upgraded",
    description: "Our school website has been upgraded with new features including online fee payment and digital library access.",
    priority: "medium",
    targetAudience: "All Users",
    status: "active",
    publishedDate: "2026-01-15",
  },
  {
    id: "A003",
    title: "Science Fair 2026",
    description: "Annual science fair will be held on March 15, 2026. Students interested in participating should register by February 28.",
    priority: "high",
    targetAudience: "Students",
    status: "active",
    publishedDate: "2026-01-22",
  },
  {
    id: "A004",
    title: "Transportation Route Changes",
    description: "Due to road construction, bus routes 3 and 5 have been modified. Check updated routes on the website.",
    priority: "medium",
    targetAudience: "Bus Users",
    status: "active",
    publishedDate: "2026-02-03",
  },
  {
    id: "A005",
    title: "Holiday Notice - Independence Day",
    description: "The school will remain closed on March 26, 2026 in observance of Independence Day.",
    priority: "low",
    targetAudience: "All",
    status: "active",
    publishedDate: "2026-03-01",
  },
]

export interface News {
  id: string
  title: string
  description: string
  category: string
  author: string
  status: "active" | "inactive"
  publishedDate: string
}

export const news: News[] = [
  {
    id: "NW001",
    title: "Students Win National Debate Competition",
    description: "Our school's debate team secured first place at the National Debate Championship 2026, competing against 50 schools across the country.",
    category: "Achievement",
    author: "Sarah Ahmed",
    status: "active",
    publishedDate: "2026-01-12",
  },
  {
    id: "NW002",
    title: "New Computer Lab Inaugurated",
    description: "State-of-the-art computer lab with 50 workstations was inaugurated by the Education Minister on January 18, 2026.",
    category: "Infrastructure",
    author: "Mohammad Rahman",
    status: "active",
    publishedDate: "2026-01-18",
  },
  {
    id: "NW003",
    title: "School Orchestra Performs at Cultural Festival",
    description: "The school orchestra gave a stellar performance at the City Cultural Festival, receiving standing ovation from the audience.",
    category: "Cultural",
    author: "Fatima Khan",
    status: "active",
    publishedDate: "2026-01-28",
  },
  {
    id: "NW004",
    title: "Environmental Club Plants 500 Trees",
    description: "In collaboration with the City Corporation, our Environmental Club planted 500 trees in the local park as part of the Green City initiative.",
    category: "Environment",
    author: "Abdul Karim",
    status: "active",
    publishedDate: "2026-02-04",
  },
  {
    id: "NW005",
    title: "Alumni Association Annual Meet",
    description: "The Alumni Association held its annual gathering with over 200 former students attending from various batches.",
    category: "Alumni",
    author: "Nadia Islam",
    status: "inactive",
    publishedDate: "2026-01-30",
  },
]

export interface Event {
  id: string
  title: string
  description: string
  eventDate: string
  location: string
  organizer: string
  status: "upcoming" | "ongoing" | "completed"
  registeredAt: string
}

export const events: Event[] = [
  {
    id: "E001",
    title: "Annual Sports Day 2026",
    description: "A full day of sports activities including athletics, football, cricket, and indoor games for all students.",
    eventDate: "2026-03-20",
    location: "School Sports Ground",
    organizer: "Sports Department",
    status: "upcoming",
    registeredAt: "2026-01-10",
  },
  {
    id: "E002",
    title: "Science Exhibition",
    description: "Students will showcase their scientific projects and experiments. Open to parents and visitors.",
    eventDate: "2026-03-15",
    location: "Science Lab & Auditorium",
    organizer: "Science Department",
    status: "upcoming",
    registeredAt: "2026-01-15",
  },
  {
    id: "E003",
    title: "Cultural Night",
    description: "An evening of music, dance, drama, and cultural performances by students from all grades.",
    eventDate: "2026-04-05",
    location: "School Auditorium",
    organizer: "Cultural Committee",
    status: "upcoming",
    registeredAt: "2026-01-20",
  },
  {
    id: "E004",
    title: "Career Counseling Workshop",
    description: "Interactive workshop with industry professionals to guide students about career opportunities and higher education.",
    eventDate: "2026-02-28",
    location: "Conference Hall",
    organizer: "Career Guidance Cell",
    status: "upcoming",
    registeredAt: "2026-01-25",
  },
  {
    id: "E005",
    title: "Blood Donation Camp",
    description: "Annual blood donation camp organized in collaboration with City Blood Bank. Teachers, staff, and senior students can participate.",
    eventDate: "2026-02-15",
    location: "School Medical Room",
    organizer: "Health & Welfare Committee",
    status: "completed",
    registeredAt: "2026-01-05",
  },
]
