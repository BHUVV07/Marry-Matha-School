export interface ClassOffering {
  id: string;
  name: string;
  subtext: string;
  ageCriteria: string;
  description: string;
}

export interface LeadershipMember {
  designation: string;
  name: string;
}

export interface SchoolConfig {
  name: string;
  shortName: string;
  tagline: string;
  motto: string;
  description: string;
  establishedYear: number;
  establishedDate: string;
  schoolCode: string;
  affiliation: string;
  affiliationNotice: string;
  levelOfSchooling: string;
  mediumOfInstruction: string;
  studentGenderType: string;
  managementType: string;
  managementHeadOffice: string;
  schoolType: string;
  principalName: string;
  leadership: {
    motherSuperior: string;
    manager: string;
    headmistress: string;
    members: LeadershipMember[];
  };
  highlights: {
    established: string;
    studentsAtBeginning: number;
    presentStudents: number;
    teachingStaffAtBeginning: number;
    presentTeachingStaff: number;
    communicativeEnglishTeachers: number;
    officeAssistants: number;
    nonTeachingStaff: number;
    classesRunning: string;
    nextAdmissionClasses: string;
    futureClasses: string;
  };
  vision: string;
  mission: string[];
  whyChoose: string[];
  contact: {
    phone: string;
    displayPhone: string;
    email: string;
    admissionsEmail: string;
    address: {
      line1: string;
      line2: string;
      city: string;
      taluk: string;
      district: string;
      state: string;
      pinCode: string;
      fullText: string;
      mapQuery: string;
    };
    timings: {
      schoolHours: string;
      officeHours: string;
      visitingHours: string;
    };
    whatsApp: {
      enabled: boolean;
      phoneNumberPlaceholder: string;
      defaultMessage: string;
    };
    socialLinks: {
      facebook: string;
      instagram: string;
      youtube: string;
      linkedin: string;
    };
  };
  admissions: {
    currentSession: string;
    status: "OPEN" | "UPCOMING" | "CLOSED";
    statusLabel: string;
    enquiryNotice: string;
    classesOffered: ClassOffering[];
  };
  disclaimer: string;
}

export const schoolConfig: SchoolConfig = {
  name: "Mary Matha English Medium School",
  shortName: "MMEMS",
  tagline: "Light of Knowledge • Nurturing Character, Fostering Curiosity",
  motto: "Light of Knowledge",
  description:
    "Established on 2nd June 2023 under the Sisters of Adoration of the Blessed Sacrament (S.A.B.S.), Mary Matha English Medium School in Ripponpet, Hosanagara Taluk, Shimoga, Karnataka provides quality English-medium education following the Karnataka State Government curriculum from Pre-KG to Grade 3 (expanding LKG to 5th Class).",
  establishedYear: 2023,
  establishedDate: "2nd June 2023",
  schoolCode: "Karnataka State Govt. Curriculum",
  affiliation: "Karnataka State Government Curriculum",
  affiliationNotice:
    "Managed by the Sisters of Adoration of the Blessed Sacrament (S.A.B.S.), Head Office at Pala, Kottayam District, Kerala. English-medium instruction following the Karnataka State Government curriculum.",
  levelOfSchooling: "Pre-KG to Grade 3 (Next Admission: LKG to 5th • Future: LKG to 10th)",
  mediumOfInstruction: "English",
  studentGenderType: "Co-educational (Boys & Girls)",
  managementType: "Sisters of Adoration of the Blessed Sacrament (S.A.B.S.)",
  managementHeadOffice: "Pala, Kottayam District, Kerala, India",
  schoolType: "Co-educational English Medium School",
  principalName: "Sr. Jubit Kollakombil",
  leadership: {
    motherSuperior: "Sr. Mareena Njarakattil",
    manager: "Sr. Mercy Thadathikkunnel",
    headmistress: "Sr. Jubit Kollakombil",
    members: [
      {
        designation: "Mother Superior",
        name: "Sr. Mareena Njarakattil",
      },
      {
        designation: "Manager of the School",
        name: "Sr. Mercy Thadathikkunnel",
      },
      {
        designation: "Headmistress",
        name: "Sr. Jubit Kollakombil",
      },
    ],
  },
  highlights: {
    established: "2nd June 2023",
    studentsAtBeginning: 14,
    presentStudents: 110,
    teachingStaffAtBeginning: 3,
    presentTeachingStaff: 9,
    communicativeEnglishTeachers: 1,
    officeAssistants: 1,
    nonTeachingStaff: 1,
    classesRunning: "Pre-KG to Grade 3",
    nextAdmissionClasses: "LKG to 5th Class",
    futureClasses: "LKG to 10th Standard",
  },
  vision:
    "To nurture responsible, confident, compassionate, and knowledgeable individuals who contribute positively to society through quality education, strong moral values, and lifelong learning.",
  mission: [
    "To provide quality education in a child-friendly environment.",
    "To encourage curiosity, creativity, and critical thinking.",
    "To develop moral values, discipline, and respect for others.",
    "To identify and nurture every child's unique talents.",
    "To promote physical, intellectual, emotional, and spiritual development.",
    "To create a strong partnership between parents, teachers, and the school.",
  ],
  whyChoose: [
    "Quality English-medium education",
    "Caring and dedicated teachers",
    "Safe and child-friendly learning environment",
    "Individual attention to young learners",
    "Strong moral and ethical values",
    "Activity-based and joyful learning",
    "Focus on all-round personality development",
  ],
  contact: {
    phone: "+91 81472 62014",
    displayPhone: "+91 81472 62014",
    email: "marymathaems969@gmail.com",
    admissionsEmail: "marymathaems969@gmail.com",
    address: {
      line1: "Mary Matha English Medium School",
      line2: "Ripponpet, Hosanagara Taluk",
      city: "Ripponpet",
      taluk: "Hosanagara",
      district: "Shimoga (Shivamogga)",
      state: "Karnataka",
      pinCode: "577426",
      fullText:
        "Mary Matha English Medium School, Ripponpet, Hosanagara Taluk, Shimoga - 577426, Karnataka, India",
      mapQuery:
        "Mary+Matha+English+Medium+School+Ripponpet+Hosanagara+Shimoga+577426",
    },
    timings: {
      schoolHours: "Monday – Friday: 8:45 AM to 3:30 PM | Saturday: 8:45 AM to 1:00 PM",
      officeHours: "Monday – Friday: 9:00 AM to 4:00 PM | Saturday: 9:00 AM to 1:30 PM",
      visitingHours: "Monday – Friday: 10:30 AM to 1:30 PM (School Office / Headmistress)",
    },
    whatsApp: {
      enabled: true,
      phoneNumberPlaceholder: "918147262014",
      defaultMessage:
        "Hello, I would like to make an enquiry regarding Admissions 2027–2028 (LKG to 5th Class) at Mary Matha English Medium School, Ripponpet.",
    },
    socialLinks: {
      facebook: "#",
      instagram: "#",
      youtube: "#",
      linkedin: "#",
    },
  },
  admissions: {
    currentSession: "Academic Year 2027–2028",
    status: "OPEN",
    statusLabel: "Admissions Open 2027–2028 (LKG to 5th Class)",
    enquiryNotice:
      "Submit an enquiry online, call +91 81472 62014, or email marymathaems969@gmail.com to visit our campus in Ripponpet and connect with our admissions office.",
    classesOffered: [
      {
        id: "pre-primary",
        name: "Pre-Primary Wing",
        subtext: "Pre-KG, LKG & UKG (Running)",
        ageCriteria: "3 to 5 years",
        description:
          "Joyful, activity-based early learning building foundational English phonics, motor skills, curiosity, and moral values in a safe, child-friendly space.",
      },
      {
        id: "primary-running",
        name: "Lower Primary Wing",
        subtext: "Grades 1 to 3 (Currently Running)",
        ageCriteria: "6 to 8 years",
        description:
          "English-medium education following the Karnataka State Government curriculum with dedicated communicative English instruction, numeracy, and smart-room learning.",
      },
      {
        id: "primary-expanding",
        name: "Expanding Primary Wing",
        subtext: "Grades 4 & 5 (Admissions Open 2027–28)",
        ageCriteria: "9 to 10 years",
        description:
          "Next-stage expansion welcoming admissions for 2027–2028, offering Science Lab, Maths Lab, Computer Lab, and holistic personality development.",
      },
      {
        id: "future-secondary",
        name: "Future High School Vision",
        subtext: "LKG to 10th Standard (Planned)",
        ageCriteria: "Progressive Expansion",
        description:
          "Continuously growing from Pre-KG–Grade 3 toward a complete LKG to 10th Standard Karnataka State curriculum institution serving Ripponpet and Hosanagara Taluk.",
      },
    ],
  },
  disclaimer:
    "Official digital portal for Mary Matha English Medium School, Ripponpet, Hosanagara Taluk, Shimoga - 577426, Karnataka. Managed by Sisters of Adoration of the Blessed Sacrament (S.A.B.S.).",
};
