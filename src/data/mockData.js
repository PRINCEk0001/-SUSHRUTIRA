export const DEMO_USERS = [
  { id: 1, email: 'hospital_admin@apollo.com', password: 'apollo123', role: 'hospital_admin', name: 'Dr. Priya Sharma', hospital: 'Apollo Hospital Delhi', avatar: 'PS' },
  { id: 2, email: 'staff@apollo.com', password: 'staff123', role: 'hospital_ops', name: 'Rajan Mehta', hospital: 'Apollo Hospital Delhi', avatar: 'RM' },
  { id: 3, email: 'patient@test.com', password: 'patient123', role: 'patient', name: 'Aditi Sharma', hospital: null, avatar: 'AS' },
  { id: 4, email: 'doctor@apollo.com', password: 'doctor123', role: 'hospital_ops', name: 'Dr. Vikram Singh', hospital: 'Apollo Hospital Delhi', avatar: 'VS' },
  { id: 5, email: 'dev@sushrutira.com', password: 'DEV_SECRET_2024', role: 'super_admin', name: 'Dr. Alaric Chen', hospital: null, avatar: 'AC' },
];

export const hospitals = [
  { id: 1, name: 'Apollo Hospital Delhi', location: 'New Delhi, Delhi', beds: 1000, occupied: 650, status: 'active', tier: 1, type: 'Multi-specialty', phone: '011-71021021', email: 'info@apollodelhi.com', icu: { total: 80, occupied: 74 }, lat: 28.5, lng: 77.2 },
  { id: 2, name: 'Max Healthcare Saket', location: 'New Delhi, Delhi', beds: 800, occupied: 736, status: 'critical', tier: 1, type: 'Multi-specialty', phone: '011-26515050', email: 'info@maxhealthcare.in', icu: { total: 60, occupied: 58 }, lat: 28.52, lng: 77.21 },
  { id: 3, name: 'Fortis Memorial Hospital', location: 'Gurugram, Haryana', beds: 750, occupied: 480, status: 'active', tier: 1, type: 'Multi-specialty', phone: '0124-4921021', email: 'info@fortishospitals.com', icu: { total: 50, occupied: 32 }, lat: 28.46, lng: 77.07 },
  { id: 4, name: 'LifeCare Hospital', location: 'Bangalore, Karnataka', beds: 500, occupied: 320, status: 'active', tier: 2, type: 'General', phone: '080-22221111', email: 'info@lifecare.in', icu: { total: 30, occupied: 18 }, lat: 12.97, lng: 77.59 },
  { id: 5, name: 'Apex Clinic', location: 'New Delhi, Delhi', beds: 200, occupied: 190, status: 'critical', tier: 3, type: 'Clinic', phone: '011-23456789', email: 'info@apexclinic.in', icu: { total: 10, occupied: 10 }, lat: 28.63, lng: 77.22 },
  { id: 6, name: 'St. Mary\'s General', location: 'Pune, Maharashtra', beds: 600, occupied: 380, status: 'active', tier: 2, type: 'General', phone: '020-27141111', email: 'info@stmaryspune.in', icu: { total: 40, occupied: 22 }, lat: 18.52, lng: 73.86 },
  { id: 7, name: 'Narayana Health', location: 'Kolkata, West Bengal', beds: 900, occupied: 560, status: 'active', tier: 1, type: 'Multi-specialty', phone: '033-71225000', email: 'info@narayanahealth.org', icu: { total: 70, occupied: 45 }, lat: 22.57, lng: 88.36 },
  { id: 8, name: 'Global Speciality Hospital', location: 'Chennai, Tamil Nadu', beds: 700, occupied: 420, status: 'active', tier: 1, type: 'Multi-specialty', phone: '044-42001234', email: 'info@globalspeciality.in', icu: { total: 55, occupied: 30 }, lat: 13.08, lng: 80.27 },
  { id: 9, name: 'City Hospital', location: 'Mumbai, Maharashtra', beds: 450, occupied: 445, status: 'critical', tier: 2, type: 'General', phone: '022-24441234', email: 'info@cityhospitalmumbai.in', icu: { total: 25, occupied: 25 }, lat: 19.07, lng: 72.87 },
  { id: 10, name: 'Rainbow Children\'s Hospital', location: 'Hyderabad, Telangana', beds: 350, occupied: 210, status: 'active', tier: 2, type: 'Pediatric', phone: '040-44555666', email: 'info@rainbowhospitals.in', icu: { total: 30, occupied: 14 }, lat: 17.38, lng: 78.48 },
];

export const doctors = [
  { id: 1, name: 'Dr. Aris Thorne', specialty: 'Cardiology', hospital: 'Apollo Hospital Delhi', hospitalId: 1, rating: 4.8, patients: 1240, status: 'available', experience: 15, avatar: 'AT', email: 'aris.thorne@apollo.com' },
  { id: 2, name: 'Dr. Elena Vance', specialty: 'Neurology', hospital: 'Apollo Hospital Delhi', hospitalId: 1, rating: 4.9, patients: 890, status: 'available', experience: 12, avatar: 'EV', email: 'elena.vance@apollo.com' },
  { id: 3, name: 'Dr. Julian Marsh', specialty: 'Surgery', hospital: 'Apollo Hospital Delhi', hospitalId: 1, rating: 4.7, patients: 2100, status: 'off-duty', experience: 20, avatar: 'JM', email: 'julian.marsh@apollo.com' },
  { id: 4, name: 'Dr. Sarah Koven', specialty: 'Pediatrics', hospital: 'Apollo Hospital Delhi', hospitalId: 1, rating: 5.0, patients: 1560, status: 'available', experience: 10, avatar: 'SK', email: 'sarah.koven@apollo.com' },
  { id: 5, name: 'Dr. Marcus Wei', specialty: 'Oncology', hospital: 'Apollo Hospital Delhi', hospitalId: 1, rating: 4.6, patients: 640, status: 'available', experience: 18, avatar: 'MW', email: 'marcus.wei@apollo.com' },
  { id: 6, name: 'Dr. Vikram Singh', specialty: 'Orthopedics', hospital: 'Apollo Hospital Delhi', hospitalId: 1, rating: 4.5, patients: 980, status: 'available', experience: 14, avatar: 'VS', email: 'vikram.singh@apollo.com' },
  { id: 7, name: 'Dr. Priya Sharma', specialty: 'Gynecology', hospital: 'Apollo Hospital Delhi', hospitalId: 1, rating: 4.9, patients: 1100, status: 'available', experience: 16, avatar: 'PS', email: 'priya.sharma@apollo.com' },
  { id: 8, name: 'Dr. Robert Lee', specialty: 'Cardiology', hospital: 'Max Healthcare Saket', hospitalId: 2, rating: 4.7, patients: 880, status: 'available', experience: 22, avatar: 'RL', email: 'robert.lee@maxhealthcare.in' },
  { id: 9, name: 'Dr. Maya Patel', specialty: 'ICU', hospital: 'Fortis Memorial Hospital', hospitalId: 3, rating: 4.8, patients: 720, status: 'on-call', experience: 11, avatar: 'MP', email: 'maya.patel@fortis.com' },
  { id: 10, name: 'Dr. Alex Chen', specialty: 'Pediatrics', hospital: 'LifeCare Hospital', hospitalId: 4, rating: 4.6, patients: 540, status: 'available', experience: 9, avatar: 'AC', email: 'alex.chen@lifecare.in' },
  { id: 11, name: 'Dr. Linda Ross', specialty: 'Radiology', hospital: 'Apollo Hospital Delhi', hospitalId: 1, rating: 4.4, patients: 1800, status: 'available', experience: 17, avatar: 'LR', email: 'linda.ross@apollo.com' },
  { id: 12, name: 'Dr. Julian Vance', specialty: 'Oncology', hospital: 'Apollo Hospital Delhi', hospitalId: 1, rating: 4.7, patients: 430, status: 'available', experience: 13, avatar: 'JV', email: 'julian.vance@apollo.com' },
];

export const patients = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: ['Aditi Sharma', 'Rahul Mehra', 'Elena Gilbert', 'Jonathan Stark', 'Pooja Iyer', 'Karan Luthra', 'Sonia Kapoor', 'Arjun Reddy', 'Meera Nair', 'Vikash Gupta'][i % 10] + (i >= 10 ? ` ${Math.floor(i / 10) + 1}` : ''),
  age: 20 + (i * 3 % 50),
  gender: i % 2 === 0 ? 'Female' : 'Male',
  bloodGroup: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-', 'AB-'][i % 8],
  hospital: hospitals[i % hospitals.length].name,
  hospitalId: hospitals[i % hospitals.length].id,
  doctor: doctors[i % doctors.length].name,
  doctorId: doctors[i % doctors.length].id,
  ward: ['General A', 'General B', 'ICU', 'Emergency', 'NICU'][i % 5],
  bed: `A${101 + (i % 30)}`,
  admitted: `2024-0${(i % 9) + 1}-${10 + (i % 20)}`,
  status: ['admitted', 'OPD', 'discharged', 'critical'][i % 4],
  diagnosis: ['Pneumonia', 'Fracture', 'Diabetes', 'Hypertension', 'Appendicitis', 'COVID-19', 'Dengue', 'Cardiac Arrest', 'Stroke', 'Kidney Stone'][i % 10],
  phone: `98${(10000000 + i * 1234567) % 100000000}`,
  email: `patient${i + 1}@test.com`,
}));

export const medicines = [
  { id: 1, name: 'Amoxicillin 500mg', category: 'Antibiotics', sku: 'AMX-500-221', stock: 742, minStock: 100, unit: 'Capsule', expiry: '2025-10-15', supplier: 'Pfizer Pharma', prices: { apollo: 12.45, max: 13.20, fortis: 11.80, lifecare: 14.00, apex: 15.50 }, status: 'stable' },
  { id: 2, name: 'Insulin Glargine', category: 'Diabetes', sku: 'INS-881-Z1', stock: 12, minStock: 50, unit: 'Pen', expiry: '2024-12-15', supplier: 'Sanofi-Aventis', prices: { apollo: 84.20, max: 88.00, fortis: 82.50, lifecare: 90.00, apex: 95.00 }, status: 'critical' },
  { id: 3, name: 'Paracetamol 500mg', category: 'Analgesics', sku: 'PCM-500-110', stock: 1200, minStock: 200, unit: 'Tablet', expiry: '2026-03-20', supplier: 'Cipla Ltd', prices: { apollo: 2.50, max: 2.80, fortis: 2.30, lifecare: 3.00, apex: 3.20 }, status: 'stable' },
  { id: 4, name: 'Propofol 200mg/20ml', category: 'Anesthetic', sku: 'PPF-102-X2', stock: 42, minStock: 80, unit: 'Vial', expiry: '2024-12-01', supplier: 'Fresenius Kabi', prices: { apollo: 180.00, max: 195.00, fortis: 175.00, lifecare: 210.00, apex: 220.00 }, status: 'low' },
  { id: 5, name: 'Metformin 850mg', category: 'Diabetes', sku: 'MET-224-A1', stock: 5400, minStock: 500, unit: 'Tablet', expiry: '2026-01-10', supplier: 'Sun Pharma', prices: { apollo: 8.40, max: 9.00, fortis: 8.00, lifecare: 9.50, apex: 10.00 }, status: 'stable' },
  { id: 6, name: 'Epinephrine 0.3mg', category: 'Emergency', sku: 'EPI-300-E1', stock: 8, minStock: 30, unit: 'Injector', expiry: '2025-06-15', supplier: 'Mylan', prices: { apollo: 45.00, max: 48.00, fortis: 44.00, lifecare: 52.00, apex: 55.00 }, status: 'critical' },
  { id: 7, name: 'Atorvastatin 40mg', category: 'Cardiac', sku: 'ATV-40-C3', stock: 880, minStock: 150, unit: 'Tablet', expiry: '2025-09-20', supplier: 'Ranbaxy', prices: { apollo: 22.00, max: 24.00, fortis: 21.00, lifecare: 26.00, apex: 28.00 }, status: 'stable' },
  { id: 8, name: 'Ondansetron 4mg', category: 'Antiemetic', sku: 'OND-4-G2', stock: 320, minStock: 80, unit: 'Tablet', expiry: '2025-11-30', supplier: 'GlaxoSmithKline', prices: { apollo: 18.00, max: 19.50, fortis: 17.50, lifecare: 21.00, apex: 22.00 }, status: 'stable' },
  { id: 9, name: 'Morphine 10mg', category: 'Analgesics', sku: 'MOR-10-N4', stock: 65, minStock: 40, unit: 'Vial', expiry: '2025-08-15', supplier: 'Neon Labs', prices: { apollo: 35.00, max: 38.00, fortis: 34.00, lifecare: 40.00, apex: 42.00 }, status: 'stable' },
  { id: 10, name: 'Dexamethasone 4mg', category: 'Corticosteroid', sku: 'DEX-4-S5', stock: 190, minStock: 60, unit: 'Vial', expiry: '2025-07-10', supplier: 'Strides', prices: { apollo: 28.00, max: 30.00, fortis: 27.00, lifecare: 32.00, apex: 34.00 }, status: 'stable' },
  { id: 11, name: 'Ceftriaxone 1g', category: 'Antibiotics', sku: 'CEF-1-H6', stock: 35, minStock: 60, unit: 'Vial', expiry: '2024-11-20', supplier: 'Hetero Drugs', prices: { apollo: 95.00, max: 100.00, fortis: 92.00, lifecare: 108.00, apex: 115.00 }, status: 'low' },
  { id: 12, name: 'Heparin 5000 IU', category: 'Anticoagulant', sku: 'HEP-5K-B7', stock: 410, minStock: 100, unit: 'Vial', expiry: '2025-12-31', supplier: 'Bharat Biotech', prices: { apollo: 62.00, max: 65.00, fortis: 60.00, lifecare: 70.00, apex: 75.00 }, status: 'stable' },
];

export const beds = {
  1: {
    wards: ['General A', 'General B', 'ICU', 'Emergency', 'NICU'],
    data: Array.from({ length: 80 }, (_, i) => ({
      id: `${['A','B','C','D','E'][Math.floor(i/16)]}${101 + (i%16)}`,
      ward: ['General A', 'General B', 'ICU', 'Emergency', 'NICU'][Math.floor(i/16)],
      status: ['available','occupied','occupied','occupied','cleaning','reserved'][i % 6],
      patient: i % 6 > 0 && i % 6 < 4 ? patients[i % 50].name : null,
      patientId: i % 6 > 0 && i % 6 < 4 ? (i % 50) + 1 : null,
      doctor: i % 6 > 0 && i % 6 < 4 ? doctors[i % 12].name : null,
      admitted: i % 6 > 0 && i % 6 < 4 ? '2024-10-12' : null,
      discharge: i % 6 > 0 && i % 6 < 4 ? '2024-10-18' : null,
    })),
  },
};

export const crisisAlerts = [
  { id: 1, hospital: 'City Hospital', city: 'Mumbai', type: 'ICU_FULL', message: 'ICU at 100% capacity. Diverting patients.', priority: 'critical', time: '2m ago', status: 'active', hospitalId: 9 },
  { id: 2, hospital: 'LifeCare Hospital', city: 'Bangalore', type: 'BLOOD_LOW', message: 'O- blood group critically low (< 5 units).', priority: 'high', time: '15m ago', status: 'active', hospitalId: 4 },
  { id: 3, hospital: 'Apex Clinic', city: 'Delhi', type: 'EQUIPMENT', message: 'Ventilator failure in emergency ward.', priority: 'critical', time: '24m ago', status: 'active', hospitalId: 5 },
];

export const bloodBank = [
  { type: 'A+', units: { apollo: 45, max: 12, fortis: 28, lifecare: 5, apex: 0, stmary: 18, narayana: 32, global: 22 } },
  { type: 'A-', units: { apollo: 8, max: 3, fortis: 11, lifecare: 2, apex: 0, stmary: 6, narayana: 9, global: 7 } },
  { type: 'B+', units: { apollo: 38, max: 22, fortis: 19, lifecare: 8, apex: 2, stmary: 14, narayana: 28, global: 16 } },
  { type: 'B-', units: { apollo: 6, max: 4, fortis: 8, lifecare: 1, apex: 0, stmary: 5, narayana: 7, global: 4 } },
  { type: 'O+', units: { apollo: 62, max: 35, fortis: 44, lifecare: 12, apex: 3, stmary: 25, narayana: 48, global: 31 } },
  { type: 'O-', units: { apollo: 4, max: 2, fortis: 6, lifecare: 0, apex: 0, stmary: 3, narayana: 5, global: 2 } },
  { type: 'AB+', units: { apollo: 22, max: 14, fortis: 18, lifecare: 6, apex: 1, stmary: 10, narayana: 16, global: 12 } },
  { type: 'AB-', units: { apollo: 3, max: 1, fortis: 4, lifecare: 0, apex: 0, stmary: 2, narayana: 3, global: 1 } },
];

export const opdQueue = [
  { token: '021', name: 'Aditi Sharma', specialty: 'General Medicine', doctor: 'Dr. Varma', status: 'in-cabin', wait: 0 },
  { token: '022', name: 'Rahul Mehra', specialty: 'Cardiology', doctor: 'Dr. Singh', status: 'waiting', wait: 15 },
  { token: '023', name: 'Elena Gilbert', specialty: 'Neurology', doctor: 'Dr. Gupta', status: 'waiting', wait: 30 },
  { token: '024', name: 'Sonia Kapoor', specialty: 'Orthopedics', doctor: 'Dr. Vikram', status: 'waiting', wait: 45 },
  { token: '025', name: 'Arjun Reddy', specialty: 'Dermatology', doctor: 'Dr. Patel', status: 'waiting', wait: 60 },
  { token: '026', name: 'Meera Nair', specialty: 'Gynecology', doctor: 'Dr. Sharma', status: 'waiting', wait: 75 },
];

export const otSchedule = [
  { id: 1, procedure: 'Appendectomy', surgeon: 'Dr. Julian Marsh', room: 'OT-1', start: '08:00', end: '10:00', day: 'Mon', status: 'completed' },
  { id: 2, procedure: 'Knee Replacement', surgeon: 'Dr. Vikram Singh', room: 'OT-2', start: '09:00', end: '12:00', day: 'Mon', status: 'in-progress' },
  { id: 3, procedure: 'CABG Surgery', surgeon: 'Dr. Aris Thorne', room: 'OT-3', start: '10:00', end: '14:00', day: 'Tue', status: 'scheduled' },
  { id: 4, procedure: 'Craniotomy', surgeon: 'Dr. Elena Vance', room: 'OT-1', start: '08:00', end: '13:00', day: 'Wed', status: 'scheduled' },
  { id: 5, procedure: 'Cholecystectomy', surgeon: 'Dr. Julian Marsh', room: 'OT-2', start: '07:30', end: '09:30', day: 'Thu', status: 'scheduled' },
  { id: 6, procedure: 'Hip Replacement', surgeon: 'Dr. Vikram Singh', room: 'OT-1', start: '11:00', end: '14:00', day: 'Fri', status: 'scheduled' },
];

export const notifications = [
  { id: 1, type: 'alert', message: 'ICU at City Hospital is full. 3 patients need redirection.', time: '2m ago', read: false },
  { id: 2, type: 'info', message: 'Dr. Elena Vance approved for Neurology OPD expansion.', time: '18m ago', read: false },
  { id: 3, type: 'warning', message: 'Insulin Glargine stock critically low at Apollo Delhi.', time: '1h ago', read: false },
  { id: 4, type: 'success', message: 'Fortis Memorial Hospital approved and onboarded.', time: '3h ago', read: true },
  { id: 5, type: 'info', message: 'Monthly billing report ready for download.', time: '5h ago', read: true },
];

export const specialties = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Gynecology', 'Oncology', 'Dermatology', 'General Medicine', 'Surgery', 'Radiology', 'ICU', 'Emergency Medicine'];

export const timeSlots = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'];
