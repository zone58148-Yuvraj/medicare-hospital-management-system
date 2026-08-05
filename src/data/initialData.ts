import { Doctor, Patient, Appointment, DoctorMessage, AppointmentAttemptLog } from '../types';

export const SAMPLE_DEMO_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Rajesh Sharma',
    specialization: 'Cardiology',
    qualification: 'MD, DM (Cardiology)',
    experienceYears: 14,
    contact: '+91 98765 43210',
    email: 'dr.rajesh@medicare.com',
    roomNo: 'OPD-102',
    availableShift: '09:00 - 14:00',
    startHour: 9,
    endHour: 14,
    status: 'Available',
    perDayFee: 2500,
    consultationFee: 800,
    joinedDate: '2024-01-15'
  },
  {
    id: 'doc-2',
    name: 'Dr. Priya Mehta',
    specialization: 'Emergency & Trauma',
    qualification: 'MS (General Surgery), Trauma Specialist',
    experienceYears: 10,
    contact: '+91 98123 45678',
    email: 'dr.priya@medicare.com',
    roomNo: 'ER-01',
    availableShift: '24 Hours Emergency',
    startHour: 0,
    endHour: 23,
    status: 'Available',
    perDayFee: 3000,
    consultationFee: 1000,
    joinedDate: '2024-02-01'
  },
  {
    id: 'doc-3',
    name: 'Dr. Amit Verma',
    specialization: 'Orthopedics',
    qualification: 'MS (Orthopedics), Joint Replacement Specialist',
    experienceYears: 12,
    contact: '+91 99887 76655',
    email: 'dr.amit@medicare.com',
    roomNo: 'OPD-205',
    availableShift: '10:00 - 16:00',
    startHour: 10,
    endHour: 16,
    status: 'Busy',
    perDayFee: 2200,
    consultationFee: 750,
    joinedDate: '2024-03-10'
  },
  {
    id: 'doc-4',
    name: 'Dr. Sneha Gupta',
    specialization: 'General Medicine',
    qualification: 'MBBS, MD (Medicine)',
    experienceYears: 8,
    contact: '+91 97654 32109',
    email: 'dr.sneha@medicare.com',
    roomNo: 'OPD-108',
    availableShift: '09:00 - 17:00',
    startHour: 9,
    endHour: 17,
    status: 'Available',
    perDayFee: 1800,
    consultationFee: 500,
    joinedDate: '2024-04-05'
  }
];

export const STORAGE_KEYS = {
  DOCTORS: 'medicare_doctors_v1',
  PATIENTS: 'medicare_patients_v1',
  APPOINTMENTS: 'medicare_appointments_v1',
  MESSAGES: 'medicare_messages_v1',
  LOGS: 'medicare_attempt_logs_v1',
};
