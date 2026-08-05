export type DoctorStatus = 'Available' | 'Busy' | 'In Surgery' | 'On Leave';

export type PatientStatus = 'OPD Consultation' | 'Admitted (IPD)' | 'Discharged';

export type Specialization = 
  | 'General Medicine'
  | 'Cardiology'
  | 'Orthopedics'
  | 'Neurology'
  | 'Pediatrics'
  | 'Emergency & Trauma'
  | 'General Surgery'
  | 'Dermatology'
  | 'ENT (Ear, Nose, Throat)'
  | 'Gynecology'
  | 'Pulmonology'
  | 'Other';

export interface Doctor {
  id: string;
  name: string;
  specialization: Specialization | string;
  qualification: string;
  experienceYears: number;
  contact: string;
  email: string;
  roomNo: string;
  availableShift: string; // e.g. "09:00 - 13:00" or "24 Hours"
  startHour: number; // 0-23
  endHour: number;   // 0-23
  status: DoctorStatus;
  perDayFee: number; // 24-hour / consultation fee in ₹
  consultationFee: number;
  joinedDate: string;
}

export interface Patient {
  id: string;
  tokenNo: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contact: string;
  emergencyContact: string;
  disease: string; // e.g., Accident, Fever, Malaria, Cardiac pain
  departmentNeeded: string;
  preferredTimeSlot: string;
  admissionDate: string; // ISO string
  dischargeDate?: string; // ISO string
  assignedDoctorId?: string;
  assignedDoctorName?: string;
  status: PatientStatus;
  bedNo?: string;
  dailyBedRate: number; // ₹ per 24 hours
  otherCharges: number; // medicines, tests
  createdAt: string;
}

export interface Appointment {
  id: string;
  tokenNo: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  disease: string;
  department: string;
  doctorId: string;
  doctorName: string;
  doctorRoom: string;
  appointmentDate: string; // YYYY-MM-DD
  timeSlot: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  bookedAt: string;
}

export interface DoctorMessage {
  id: string;
  doctorId: string;
  doctorName: string;
  patientName: string;
  disease: string;
  timeSlot: string;
  appointmentToken: string;
  messageText: string;
  timestamp: string;
  read: boolean;
}

export interface AppointmentAttemptLog {
  id: string;
  patientName: string;
  disease: string;
  department: string;
  timeSlot: string;
  outcome: 'Success' | 'Doctor Busy' | 'No Doctor Found';
  assignedDoctor?: string;
  message: string;
  timestamp: string;
}
