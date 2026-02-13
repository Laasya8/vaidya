// Mock data for MediConnect Hospital Management System

export const hospitals = [
  { id: 1, name: "Apollo Hospital", city: "Hyderabad" },
  { id: 2, name: "KIMS", city: "Secunderabad" },
  { id: 3, name: "Care Hospital", city: "Banjara Hills" },
  { id: 4, name: "Rainbow Hospital", city: "Jubilee Hills" },
];

export const doctors = [
  { id: 1, name: "Dr. Rajesh Sharma", specialty: "Cardiologist", fee: 1200, rating: 4.8, availability: "Available", phone: "+91 98765 43210", experience: 15, photo: "", email: "rajesh.sharma@apollo.in", qualification: "MD, DM Cardiology" },
  { id: 2, name: "Dr. Priya Menon", specialty: "Dermatologist", fee: 800, rating: 4.6, availability: "Available", phone: "+91 87654 32109", experience: 10, photo: "", email: "priya.menon@apollo.in", qualification: "MD Dermatology" },
  { id: 3, name: "Dr. Anil Kumar", specialty: "Orthopedic", fee: 1500, rating: 4.9, availability: "On Leave", phone: "+91 76543 21098", experience: 20, photo: "", email: "anil.kumar@apollo.in", qualification: "MS Orthopaedics" },
  { id: 4, name: "Dr. Sunita Reddy", specialty: "Gynecologist", fee: 1000, rating: 4.7, availability: "Available", phone: "+91 65432 10987", experience: 12, photo: "", email: "sunita.reddy@apollo.in", qualification: "MD, DGO" },
  { id: 5, name: "Dr. Vikram Patel", specialty: "Neurologist", fee: 1800, rating: 4.5, availability: "Available", phone: "+91 54321 09876", experience: 18, photo: "", email: "vikram.patel@apollo.in", qualification: "DM Neurology" },
  { id: 6, name: "Dr. Meera Iyer", specialty: "Pediatrician", fee: 700, rating: 4.8, availability: "Busy", phone: "+91 43210 98765", experience: 8, photo: "", email: "meera.iyer@apollo.in", qualification: "MD Pediatrics" },
  { id: 7, name: "Dr. Sanjay Gupta", specialty: "ENT", fee: 900, rating: 4.4, availability: "Available", phone: "+91 32109 87654", experience: 14, photo: "", email: "sanjay.gupta@apollo.in", qualification: "MS ENT" },
  { id: 8, name: "Dr. Kavita Nair", specialty: "Ophthalmologist", fee: 1100, rating: 4.6, availability: "Available", phone: "+91 21098 76543", experience: 11, photo: "", email: "kavita.nair@apollo.in", qualification: "MS Ophthalmology" },
];

export const patients = [
  { id: 1, name: "Arjun Deshmukh", age: 34, gender: "Male", blood: "O+", phone: "+91 98112 33445", lastVisit: "2026-02-12", visits: 5, upcoming: "2026-02-15", email: "arjun.d@gmail.com" },
  { id: 2, name: "Lakshmi Venkatesh", age: 45, gender: "Female", blood: "A+", phone: "+91 87223 44556", lastVisit: "2026-02-10", visits: 12, upcoming: "2026-02-14", email: "lakshmi.v@gmail.com" },
  { id: 3, name: "Rohan Mehta", age: 28, gender: "Male", blood: "B+", phone: "+91 76334 55667", lastVisit: "2026-02-11", visits: 3, upcoming: null, email: "rohan.m@gmail.com" },
  { id: 4, name: "Anita Krishnan", age: 52, gender: "Female", blood: "AB-", phone: "+91 65445 66778", lastVisit: "2026-02-09", visits: 8, upcoming: "2026-02-13", email: "anita.k@gmail.com" },
  { id: 5, name: "Suresh Babu", age: 61, gender: "Male", blood: "O-", phone: "+91 54556 77889", lastVisit: "2026-02-08", visits: 15, upcoming: "2026-02-14", email: "suresh.b@gmail.com" },
  { id: 6, name: "Deepa Nair", age: 39, gender: "Female", blood: "A-", phone: "+91 43667 88990", lastVisit: "2026-02-12", visits: 6, upcoming: null, email: "deepa.n@gmail.com" },
  { id: 7, name: "Karthik Rajan", age: 42, gender: "Male", blood: "B-", phone: "+91 32778 99001", lastVisit: "2026-02-07", visits: 2, upcoming: "2026-02-16", email: "karthik.r@gmail.com" },
  { id: 8, name: "Priyanka Joshi", age: 30, gender: "Female", blood: "AB+", phone: "+91 21889 00112", lastVisit: "2026-02-13", visits: 4, upcoming: "2026-02-13", email: "priyanka.j@gmail.com" },
];

export type AppointmentStatus = "Confirmed" | "Waiting" | "In Progress" | "Completed" | "Cancelled";

export const appointments = [
  { id: 1, time: "09:00 AM", patient: "Arjun Deshmukh", patientId: 1, doctor: "Dr. Rajesh Sharma", doctorId: 1, source: "Walk-in", status: "Completed" as AppointmentStatus, fee: 1200, notes: "Follow-up ECG recommended", date: "2026-02-13" },
  { id: 2, time: "09:30 AM", patient: "Lakshmi Venkatesh", patientId: 2, doctor: "Dr. Priya Menon", doctorId: 2, source: "Online", status: "Completed" as AppointmentStatus, fee: 800, notes: "Skin allergy treatment continued", date: "2026-02-13" },
  { id: 3, time: "10:00 AM", patient: "Anita Krishnan", patientId: 4, doctor: "Dr. Sunita Reddy", doctorId: 4, source: "Phone", status: "In Progress" as AppointmentStatus, fee: 1000, notes: "Routine checkup", date: "2026-02-13" },
  { id: 4, time: "10:30 AM", patient: "Suresh Babu", patientId: 5, doctor: "Dr. Vikram Patel", doctorId: 5, source: "Walk-in", status: "Waiting" as AppointmentStatus, fee: 1800, notes: "Migraine follow-up", date: "2026-02-13" },
  { id: 5, time: "11:00 AM", patient: "Priyanka Joshi", patientId: 8, doctor: "Dr. Meera Iyer", doctorId: 6, source: "Online", status: "Confirmed" as AppointmentStatus, fee: 700, notes: "Fever and cold symptoms", date: "2026-02-13" },
  { id: 6, time: "11:30 AM", patient: "Rohan Mehta", patientId: 3, doctor: "Dr. Rajesh Sharma", doctorId: 1, source: "Referral", status: "Confirmed" as AppointmentStatus, fee: 1200, notes: "Chest pain evaluation", date: "2026-02-13" },
  { id: 7, time: "12:00 PM", patient: "Deepa Nair", patientId: 6, doctor: "Dr. Sanjay Gupta", doctorId: 7, source: "Walk-in", status: "Confirmed" as AppointmentStatus, fee: 900, notes: "Ear infection", date: "2026-02-13" },
  { id: 8, time: "02:00 PM", patient: "Karthik Rajan", patientId: 7, doctor: "Dr. Kavita Nair", doctorId: 8, source: "Online", status: "Confirmed" as AppointmentStatus, fee: 1100, notes: "Eye checkup", date: "2026-02-13" },
  { id: 9, time: "09:15 AM", patient: "Arjun Deshmukh", patientId: 1, doctor: "Dr. Rajesh Sharma", doctorId: 1, source: "Walk-in", status: "Cancelled" as AppointmentStatus, fee: 1200, notes: "", date: "2026-02-12" },
  { id: 10, time: "10:00 AM", patient: "Lakshmi Venkatesh", patientId: 2, doctor: "Dr. Sunita Reddy", doctorId: 4, source: "Phone", status: "Completed" as AppointmentStatus, fee: 1000, notes: "Referred to lab tests", date: "2026-02-12" },
];

export const queueData = [
  { position: 1, patient: "Arjun Deshmukh", patientId: 1, doctor: "Dr. Rajesh Sharma", tokenNo: "A001", status: "Completed" as const, checkedInAt: "08:45 AM" },
  { position: 2, patient: "Lakshmi Venkatesh", patientId: 2, doctor: "Dr. Priya Menon", tokenNo: "A002", status: "Completed" as const, checkedInAt: "08:50 AM" },
  { position: 3, patient: "Anita Krishnan", patientId: 4, doctor: "Dr. Sunita Reddy", tokenNo: "A003", status: "Current" as const, checkedInAt: "09:10 AM" },
  { position: 4, patient: "Suresh Babu", patientId: 5, doctor: "Dr. Vikram Patel", tokenNo: "A004", status: "Waiting" as const, checkedInAt: "09:20 AM" },
  { position: 5, patient: "Priyanka Joshi", patientId: 8, doctor: "Dr. Meera Iyer", tokenNo: "A005", status: "Waiting" as const, checkedInAt: "09:35 AM" },
  { position: 6, patient: "Rohan Mehta", patientId: 3, doctor: "Dr. Rajesh Sharma", tokenNo: "A006", status: "Waiting" as const, checkedInAt: "09:40 AM" },
  { position: 7, patient: "Deepa Nair", patientId: 6, doctor: "Dr. Sanjay Gupta", tokenNo: "A007", status: "Waiting" as const, checkedInAt: "09:55 AM" },
  { position: 8, patient: "Karthik Rajan", patientId: 7, doctor: "Dr. Kavita Nair", tokenNo: "A008", status: "Waiting" as const, checkedInAt: "10:05 AM" },
];

export const analyticsData = {
  appointmentsTrend: [
    { date: "Mon", count: 42 },
    { date: "Tue", count: 38 },
    { date: "Wed", count: 45 },
    { date: "Thu", count: 51 },
    { date: "Fri", count: 48 },
    { date: "Sat", count: 35 },
    { date: "Sun", count: 12 },
  ],
  revenueTrend: [
    { date: "Mon", amount: 52000 },
    { date: "Tue", amount: 48000 },
    { date: "Wed", amount: 61000 },
    { date: "Thu", amount: 58000 },
    { date: "Fri", amount: 55000 },
    { date: "Sat", amount: 42000 },
    { date: "Sun", amount: 15000 },
  ],
  bookingSources: [
    { source: "Walk-in", value: 40 },
    { source: "Online", value: 30 },
    { source: "Phone", value: 20 },
    { source: "Referral", value: 10 },
  ],
  topDoctors: [
    { name: "Dr. Rajesh Sharma", patients: 128, revenue: 153600, rating: 4.8 },
    { name: "Dr. Vikram Patel", patients: 95, revenue: 171000, rating: 4.5 },
    { name: "Dr. Sunita Reddy", patients: 112, revenue: 112000, rating: 4.7 },
    { name: "Dr. Priya Menon", patients: 104, revenue: 83200, rating: 4.6 },
    { name: "Dr. Meera Iyer", patients: 98, revenue: 68600, rating: 4.8 },
  ],
};
