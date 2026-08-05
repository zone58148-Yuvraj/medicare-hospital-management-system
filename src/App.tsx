import React, { useState } from 'react';
import { HospitalProvider, useHospital } from './context/HospitalContext';
import { Navbar } from './components/Navbar';
import { PatientBookingView } from './components/PatientBookingView';
import { DoctorsDirectoryView } from './components/DoctorsDirectoryView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { DoctorInboxView } from './components/DoctorInboxView';
import { BillingView } from './components/BillingView';
import { AppointmentsLogView } from './components/AppointmentsLogView';
import { AddDoctorModal } from './components/AddDoctorModal';
import { AddPatientModal } from './components/AddPatientModal';
import { Building2, Heart, ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';

function MainAppContent() {
  const { activeTab } = useHospital();
  
  const [isAddDoctorOpen, setIsAddDoctorOpen] = useState(false);
  const [isAddPatientOpen, setIsAddPatientOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800 flex flex-col justify-between">
      
      {/* Navbar Header */}
      <div>
        <Navbar 
          onOpenAddDoctor={() => setIsAddDoctorOpen(true)}
          onOpenAddPatient={() => setIsAddPatientOpen(true)}
        />

        {/* Dynamic Main View */}
        <main className="pb-12">
          {activeTab === 'booking' && <PatientBookingView />}
          {activeTab === 'doctors' && (
            <DoctorsDirectoryView onOpenAddDoctor={() => setIsAddDoctorOpen(true)} />
          )}
          {activeTab === 'admin' && (
            <AdminDashboardView 
              onOpenAddDoctor={() => setIsAddDoctorOpen(true)}
              onOpenAddPatient={() => setIsAddPatientOpen(true)}
            />
          )}
          {activeTab === 'inbox' && <DoctorInboxView />}
          {activeTab === 'billing' && <BillingView />}
          {activeTab === 'logs' && <AppointmentsLogView />}
        </main>
      </div>

      {/* Global Modals */}
      <AddDoctorModal 
        isOpen={isAddDoctorOpen} 
        onClose={() => setIsAddDoctorOpen(false)} 
      />

      <AddPatientModal 
        isOpen={isAddPatientOpen} 
        onClose={() => setIsAddPatientOpen(false)} 
      />

      {/* Hospital Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-teal-500 flex items-center justify-center text-slate-950 font-bold">
              <Building2 className="w-4 h-4" />
            </div>
            <span className="font-bold text-white text-sm">MediCare Super Speciality Hospital</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400">
            <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-teal-400" /> Emergency: +91 1800 123 4567</span>
            <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-teal-400" /> contact@medicare.com</span>
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-teal-400" /> Healthcare Enclave</span>
          </div>

          <p className="text-slate-500">
            © {new Date().getFullYear()} MediCare Hospital Management System. All rights reserved.
          </p>

        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <HospitalProvider>
      <MainAppContent />
    </HospitalProvider>
  );
}
