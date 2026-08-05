import React, { createContext, useContext, useState, useEffect } from 'react';
import { Doctor, Patient, Appointment, DoctorMessage, AppointmentAttemptLog, DoctorStatus, PatientStatus } from '../types';
import { STORAGE_KEYS, SAMPLE_DEMO_DOCTORS } from '../data/initialData';

interface BookingResult {
  success: boolean;
  appointment?: Appointment;
  doctor?: Doctor;
  message: string;
  alertNotice?: string;
}

interface HospitalContextType {
  doctors: Doctor[];
  patients: Patient[];
  appointments: Appointment[];
  messages: DoctorMessage[];
  attemptLogs: AppointmentAttemptLog[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Actions
  addDoctor: (doc: Omit<Doctor, 'id' | 'joinedDate'>) => Doctor;
  updateDoctorStatus: (doctorId: string, status: DoctorStatus) => void;
  deleteDoctor: (doctorId: string) => void;
  
  addPatientManually: (pat: Omit<Patient, 'id' | 'tokenNo' | 'createdAt'>) => Patient;
  bookAppointment: (bookingData: {
    patientName: string;
    age: number;
    gender: 'Male' | 'Female' | 'Other';
    contact: string;
    disease: string;
    departmentNeeded: string;
    preferredTimeSlot: string;
    preferredDoctorId?: string;
  }) => BookingResult;
  
  updatePatientStatus: (patientId: string, status: PatientStatus) => void;
  dischargePatient: (patientId: string) => void;
  deletePatient: (patientId: string) => void;
  
  markMessageRead: (messageId: string) => void;
  clearAllData: () => void;
  loadDemoData: () => void;
}

const HospitalContext = createContext<HospitalContextType | undefined>(undefined);

export const HospitalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DOCTORS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [patients, setPatients] = useState<Patient[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PATIENTS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [messages, setMessages] = useState<DoctorMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.MESSAGES);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [attemptLogs, setAttemptLogs] = useState<AppointmentAttemptLog[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LOGS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeTab, setActiveTab] = useState<string>('booking');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(attemptLogs));
  }, [attemptLogs]);

  // Add new doctor
  const addDoctor = (docData: Omit<Doctor, 'id' | 'joinedDate'>): Doctor => {
    const newDoc: Doctor = {
      ...docData,
      id: 'doc-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      joinedDate: new Date().toISOString().split('T')[0],
    };
    setDoctors(prev => [newDoc, ...prev]);
    return newDoc;
  };

  const updateDoctorStatus = (doctorId: string, status: DoctorStatus) => {
    setDoctors(prev => prev.map(d => d.id === doctorId ? { ...d, status } : d));
  };

  const deleteDoctor = (doctorId: string) => {
    setDoctors(prev => prev.filter(d => d.id !== doctorId));
  };

  const addPatientManually = (patData: Omit<Patient, 'id' | 'tokenNo' | 'createdAt'>): Patient => {
    const tokenNo = 'PAT-' + Math.floor(1000 + Math.random() * 9000);
    const newPat: Patient = {
      ...patData,
      id: 'pat-' + Date.now(),
      tokenNo,
      createdAt: new Date().toISOString(),
    };
    setPatients(prev => [newPat, ...prev]);
    return newPat;
  };

  // Core Appointment Engine
  const bookAppointment = (data: {
    patientName: string;
    age: number;
    gender: 'Male' | 'Female' | 'Other';
    contact: string;
    disease: string;
    departmentNeeded: string;
    preferredTimeSlot: string;
    preferredDoctorId?: string;
  }): BookingResult => {
    const timestamp = new Date().toISOString();
    const tokenNo = 'APT-' + Math.floor(100000 + Math.random() * 900000);

    // 1. Search doctors in requested department
    let matchingDoctors = doctors.filter(d => {
      if (!d.specialization) return false;
      const docSpec = d.specialization.toLowerCase();
      const reqDept = data.departmentNeeded.toLowerCase();
      return docSpec.includes(reqDept) || reqDept.includes(docSpec) || reqDept === 'all';
    });

    // If specific doctor was picked
    if (data.preferredDoctorId) {
      const specificDoc = doctors.find(d => d.id === data.preferredDoctorId);
      if (specificDoc) {
        matchingDoctors = [specificDoc];
      }
    }

    // 2. Check for available doctors
    const availableDoctor = matchingDoctors.find(d => d.status === 'Available');

    if (!availableDoctor) {
      // CASE A: No doctor available or all busy
      const outcome = matchingDoctors.length === 0 ? 'No Doctor Found' : 'Doctor Busy';
      const englishMsg = "Doctor is currently busy or unavailable. Appointment cannot be scheduled at this time.";
      const noticeAlert = "Please try again later or select another time slot / department.";

      const logEntry: AppointmentAttemptLog = {
        id: 'log-' + Date.now(),
        patientName: data.patientName,
        disease: data.disease,
        department: data.departmentNeeded,
        timeSlot: data.preferredTimeSlot,
        outcome,
        message: englishMsg,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setAttemptLogs(prev => [logEntry, ...prev]);

      return {
        success: false,
        message: englishMsg,
        alertNotice: noticeAlert
      };
    }

    // CASE B: Doctor available! Register patient, appointment, and doctor inbox message
    const newPatient: Patient = {
      id: 'pat-' + Date.now(),
      tokenNo,
      name: data.patientName,
      age: data.age,
      gender: data.gender,
      contact: data.contact,
      emergencyContact: data.contact,
      disease: data.disease,
      departmentNeeded: data.departmentNeeded,
      preferredTimeSlot: data.preferredTimeSlot,
      admissionDate: new Date().toISOString(),
      assignedDoctorId: availableDoctor.id,
      assignedDoctorName: availableDoctor.name,
      status: 'OPD Consultation',
      dailyBedRate: 1500,
      otherCharges: 0,
      createdAt: timestamp,
    };

    const newAppointment: Appointment = {
      id: 'apt-' + Date.now(),
      tokenNo,
      patientId: newPatient.id,
      patientName: data.patientName,
      patientAge: data.age,
      disease: data.disease,
      department: data.departmentNeeded,
      doctorId: availableDoctor.id,
      doctorName: availableDoctor.name,
      doctorRoom: availableDoctor.roomNo,
      appointmentDate: new Date().toISOString().split('T')[0],
      timeSlot: data.preferredTimeSlot,
      status: 'Confirmed',
      bookedAt: timestamp,
    };

    // Message sent to Doctor's Inbox
    const doctorMsg: DoctorMessage = {
      id: 'msg-' + Date.now(),
      doctorId: availableDoctor.id,
      doctorName: availableDoctor.name,
      patientName: data.patientName,
      disease: data.disease,
      timeSlot: data.preferredTimeSlot,
      appointmentToken: tokenNo,
      messageText: `New Appointment Assigned: Patient ${data.patientName} (Age: ${data.age}) for "${data.disease}". Scheduled Time: ${data.preferredTimeSlot}. Room: ${availableDoctor.roomNo}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false
    };

    const successLog: AppointmentAttemptLog = {
      id: 'log-' + Date.now(),
      patientName: data.patientName,
      disease: data.disease,
      department: data.departmentNeeded,
      timeSlot: data.preferredTimeSlot,
      outcome: 'Success',
      assignedDoctor: availableDoctor.name,
      message: `Appointment successfully booked with ${availableDoctor.name} in Room ${availableDoctor.roomNo}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setPatients(prev => [newPatient, ...prev]);
    setAppointments(prev => [newAppointment, ...prev]);
    setMessages(prev => [doctorMsg, ...prev]);
    setAttemptLogs(prev => [successLog, ...prev]);

    return {
      success: true,
      appointment: newAppointment,
      doctor: availableDoctor,
      message: `Appointment Confirmed! Token: ${tokenNo} with ${availableDoctor.name} (${availableDoctor.roomNo}).`
    };
  };

  const updatePatientStatus = (patientId: string, status: PatientStatus) => {
    setPatients(prev => prev.map(p => p.id === patientId ? { ...p, status } : p));
  };

  const dischargePatient = (patientId: string) => {
    const now = new Date().toISOString();
    setPatients(prev => prev.map(p => p.id === patientId ? {
      ...p,
      status: 'Discharged',
      dischargeDate: now
    } : p));
  };

  const deletePatient = (patientId: string) => {
    setPatients(prev => prev.filter(p => p.id !== patientId));
    setAppointments(prev => prev.filter(a => a.patientId !== patientId));
  };

  const markMessageRead = (messageId: string) => {
    setMessages(prev => prev.map(m => m.id === messageId ? { ...m, read: true } : m));
  };

  const clearAllData = () => {
    setDoctors([]);
    setPatients([]);
    setAppointments([]);
    setMessages([]);
    setAttemptLogs([]);
    localStorage.removeItem(STORAGE_KEYS.DOCTORS);
    localStorage.removeItem(STORAGE_KEYS.PATIENTS);
    localStorage.removeItem(STORAGE_KEYS.APPOINTMENTS);
    localStorage.removeItem(STORAGE_KEYS.MESSAGES);
    localStorage.removeItem(STORAGE_KEYS.LOGS);
  };

  const loadDemoData = () => {
    setDoctors(SAMPLE_DEMO_DOCTORS);
  };

  return (
    <HospitalContext.Provider value={{
      doctors,
      patients,
      appointments,
      messages,
      attemptLogs,
      activeTab,
      setActiveTab,
      searchQuery,
      setSearchQuery,
      addDoctor,
      updateDoctorStatus,
      deleteDoctor,
      addPatientManually,
      bookAppointment,
      updatePatientStatus,
      dischargePatient,
      deletePatient,
      markMessageRead,
      clearAllData,
      loadDemoData
    }}>
      {children}
    </HospitalContext.Provider>
  );
};

export const useHospital = () => {
  const context = useContext(HospitalContext);
  if (!context) {
    throw new Error('useHospital must be used within a HospitalProvider');
  }
  return context;
};
