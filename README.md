# Mary Matha English Medium School — Digital Ecosystem

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Proprietary-amber?style=flat-square)](#)

> **Official Public Website & Integrated School Management System** for **Mary Matha English Medium School**, Ripponpet, Hosanagara Taluk, Shimoga, Karnataka — guided by the motto **"Light of Knowledge"** and managed by the **Sisters of Adoration of the Blessed Sacrament (S.A.B.S.)**.

---

## 🏛️ Verified School Information

* **School Name:** Mary Matha English Medium School
* **Motto:** *Light of Knowledge*
* **Established:** 2nd June 2023
* **Management:** Sisters of Adoration of the Blessed Sacrament (S.A.B.S.)
* **Management Head Office:** Pala, Kottayam District, Kerala, India
* **Curriculum / Board:** Karnataka State Government Curriculum — English Medium
* **Classes Currently Running:** Pre-KG to Grade 3
* **Next Admissions (2027–2028):** LKG to 5th Class
* **Future Expansion Vision:** LKG to 10th Standard
* **Student Strength:** 110 Students *(grown from 14 students at founding)*
* **Staff Strength:** 9 Teaching & Academic Support Staff *(7 teaching staff, 1 Communicative English Teacher, 1 Office Assistant)* + 1 Non-Teaching Staff *(grown from 3 teaching + 1 non-teaching staff)*
* **Leadership Team:**
  * **Mother Superior:** Sr. Mareena Njarakattil
  * **Manager of the School:** Sr. Mercy Thadathikkunnel
  * **Headmistress:** Sr. Jubit Kollakombil
* **School Address:** Mary Matha English Medium School, Ripponpet, Hosanagara Taluk, Shimoga - 577426, Karnataka, India
* **Contact Number:** `+91 81472 62014`
* **Official Email:** `marymathaems969@gmail.com`

---

## 🚀 Key Modules & Ecosystem Architecture

The application is structured into two seamlessly integrated sections:

### 1. Public-Facing School Website
* **Home Page (`/`)**: Hero section with authentic campus imagery, motto *Light of Knowledge*, school history & growth intro, Why Choose Us highlights, academic wings preview, facilities, activities (Celebrations, Sports, Cultural Programmes, Picnics, Yoga), testimonials, admission steps, and contact overview.
* **About Page (`/about`)**: Founding history (2nd June 2023), S.A.B.S. congregation management details (Pala, Kottayam, Kerala), Leadership Team (Sr. Mareena Njarakattil, Sr. Mercy Thadathikkunnel, Sr. Jubit Kollakombil), Vision & Mission statements, school growth highlights table, and Headmistress's message.
* **Academics (`/academics`)**: Karnataka State Government curriculum, English-medium instruction, currently running Pre-KG to Grade 3, 2027–2028 LKG–5th expansion, and future 10th Standard vision.
* **Facilities (`/facilities`)**: Child-friendly Classrooms, Smart Room, Playground, Science Lab, Maths Lab, Computer Lab, Media Room & Learning Resources, and Campus Safety with interactive detail modals.
* **Faculty (`/faculty`)**: Searchable and department-filtered directory of faculty members.
* **Gallery (`/gallery`)**: High-resolution gallery with category tabs and lightbox modal featuring authentic campus photos.
* **Events & Activities (`/events`)**: School celebrations, sports, cultural programmes, educational picnics, and morning yoga sessions.
* **Admissions (`/admissions`)**: 2027–2028 Admissions (LKG to 5th Class), interactive admission enquiry form connecting directly to the Admin Admissions Pipeline, document checklist, and FAQs.
* **Contact (`/contact`)**: Address in Ripponpet, Hosanagara Taluk, Shimoga - 577426, clickable phone (`+91 81472 62014`), email (`marymathaems969@gmail.com`), WhatsApp connect, interactive embedded Google Maps locator, and direct inquiry form.

### 2. School Management System Portals
A centralized, reactive role-based management suite powered by `PortalDataContext`:

1. **Parent Portal (`/parent`)**: Monitor enrolled wards, daily attendance, timetable, homework, fee invoices, receipts, exam results, and leave applications.
2. **Student Portal (`/student`)**: Class timetable, homework assignments, exam schedule, marks, and study materials.
3. **Teacher / Faculty Portal (`/teacher`)**: Daily attendance register (synced in real-time across Parent and Admin dashboards), homework dispatch, marks entry, and student directories.
4. **Admin Portal (`/admin`)**: Student directory, live admissions enquiry pipeline, class/section management, teacher roster, fee schedules, and settings.
5. **Principal Desk (`/principal`)**: Institutional metrics, attendance rates, fee collection velocity, faculty overview, and circulars.
6. **Accountant Portal (`/accountant`)**: Fee ledgers, offline payment recording, fee reports, and printable E-receipts.

---

## 🔐 Demonstration Credentials & Test Accounts

You can log in at [`/login`](http://localhost:3000/login) using either the **One-Click Quick Role Switcher** cards or the credentials below:

> **Universal Demo Password:** `demo123`

| Role | Portal Route | Demo Email | Password | Persona & Scope |
| :--- | :--- | :--- | :--- | :--- |
| **Parent** | [`/parent`](http://localhost:3000/parent) | `parent@marymata.edu` | `demo123` | **Mr. Vikram Patel** (Wards: Rohan Patel & Ananya Patel) |
| **Student** | [`/student`](http://localhost:3000/student) | `student@marymata.edu` | `demo123` | **Rohan Patel** (Class 4-A • Roll #12) |
| **Class Teacher** | [`/teacher`](http://localhost:3000/teacher) | `classteacher@marymata.edu` | `demo123` | **Mrs. Sunita Sharma** (Class Teacher 4-A) |
| **Subject Teacher** | [`/teacher`](http://localhost:3000/teacher) | `teacher@marymata.edu` | `demo123` | **Mr. Rajesh Verma** (Physical Science & ICT Faculty) |
| **Admin** | [`/admin`](http://localhost:3000/admin) | `admin@marymata.edu` | `demo123` | **Sister Agnes D'Souza** (Administrative Director) |
| **Principal** | [`/principal`](http://localhost:3000/principal) | `principal@marymata.edu` | `demo123` | **Rev. Fr. Mathew Thomas** (Principal Portal Demo) |
| **Accountant** | [`/accountant`](http://localhost:3000/accountant) | `accountant@marymata.edu` | `demo123` | **Mr. John Fernandes** (Bursar & Accounts) |
| **Super Admin** | [`/admin`](http://localhost:3000/admin) | `superadmin@marymata.edu` | `demo123` | **Dr. Anthony Rao** (IT Infrastructure Governance) |

---

## 🛠️ Technology Stack

* **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Icons:** [Lucide React](https://lucide.dev/)
* **Animations & Effects:** [Framer Motion](https://www.framer.com/motion/) & [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)
* **Database Readiness:** PostgreSQL / Supabase schema included in `supabase/schema.sql`.

---

## 📦 Getting Started (Local Development)

```bash
git clone https://github.com/BHUVV07/Marry-Matha-School.git
cd Marry-Matha-School
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📄 Attribution

* **Institution:** Mary Matha English Medium School, Ripponpet, Hosanagara Taluk, Shimoga - 577426, Karnataka, India.
* **Managed By:** Sisters of Adoration of the Blessed Sacrament (S.A.B.S.), Pala, Kottayam District, Kerala, India.
* **Contact:** `+91 81472 62014` • `marymathaems969@gmail.com`
