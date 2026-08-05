import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { Patient } from '../types';
import { InvoiceModal } from './InvoiceModal';
import { 
  Building2, 
  Stethoscope, 
  Users, 
  Calendar, 
  Inbox, 
  Plus, 
  UserPlus, 
  Clock, 
  CheckCircle2, 
  Bed, 
  Activity,
  HeartPulse,
  DoorClosed,
  ChevronRight,
  TrendingUp,
  ShieldCheck,
  Trash2,
  Printer
} from 'lucide-react';

interface AdminDashboardViewProps {
  onOpenAddDoctor: () => void;
  onOpenAddPatient: () => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({ onOpenAddDoctor, onOpenAddPatient }) => {
  const { 
    doctors, 
    patients, 
    appointments, 
    messages, 
    setActiveTab, 
    dischargePatient,
    deletePatient
  } = useHospital();

  const [invoicePatient, setInvoicePatient] = useState<Patient | null>(null);

  const availableDoctors = doctors.filter(d => d.status === 'Available');
  const admittedPatients = patients.filter(p => p.status === 'Admitted (IPD)');
  const opdPatients = patients.filter(p => p.status === 'OPD Consultation');
  const unreadMessages = messages.filter(m => !m.read);

  const handleDeletePatient = (patient: Patient) => {
    deletePatient(patient.id);
    if (invoicePatient?.id === patient.id) {
      setInvoicePatient(null);
    }
  };

  const handleDeleteDoctor = (doctorId: string) => {
    deleteDoctor(doctorId);
  };

  const [patientFilter, setPatientFilter] = useState<'All' | 'Admitted (IPD)' | 'Discharged' | 'OPD Consultation'>('All');

  const filteredPatients = patients.filter(p => {
    if (patientFilter === 'All') return true;
    return p.status === patientFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Top Welcome & Summary Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase tracking-wider mb-1">
            <Building2 className="w-4 h-4" /> Hospital Management Portal
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Hospital Admin & Staff Dashboard
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time overview of doctors, patient admissions, disease records, and live appointments
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenAddDoctor}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs sm:text-sm font-bold shadow transition cursor-pointer"
          >
            <Plus className="w-4 h-4" /> + Doctor
          </button>
          <button
            onClick={onOpenAddPatient}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow transition cursor-pointer"
          >
            <UserPlus className="w-4 h-4" /> + Patient
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        {/* Total Doctors */}
        <div 
          onClick={() => setActiveTab('doctors')}
          className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Doctors</span>
            <div className="p-2.5 rounded-xl bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition">
              <Stethoscope className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{doctors.length}</span>
            <p className="text-xs text-emerald-600 font-semibold mt-1">
              {availableDoctors.length} Available Free Now
            </p>
          </div>
        </div>

        {/* Admitted Patients */}
        <div 
          onClick={() => setActiveTab('billing')}
          className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Admitted (IPD)</span>
            <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition">
              <Bed className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{admittedPatients.length}</span>
            <p className="text-xs text-slate-500 mt-1">
              {opdPatients.length} OPD Consultations
            </p>
          </div>
        </div>

        {/* Total Appointments */}
        <div 
          onClick={() => setActiveTab('logs')}
          className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Appointments</span>
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{appointments.length}</span>
            <p className="text-xs text-amber-600 font-semibold mt-1">
              Confirmed & Logged
            </p>
          </div>
        </div>

        {/* Doctor Alerts / Messages */}
        <div 
          onClick={() => setActiveTab('inbox')}
          className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Doctor Inbox</span>
            <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition relative">
              <Inbox className="w-5 h-5" />
              {unreadMessages.length > 0 && (
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 absolute top-1 right-1 border-2 border-white" />
              )}
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{messages.length}</span>
            <p className="text-xs text-rose-600 font-semibold mt-1">
              {unreadMessages.length} Unread Messages
            </p>
          </div>
        </div>

      </div>

      {/* Main Tables Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left: Today's Matched Appointments Table */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <Calendar className="w-5 h-5 text-teal-600" /> Recent Matched Appointments
              </h3>
              <p className="text-xs text-slate-500">Live tokens generated for patients and assigned doctors</p>
            </div>
            <button 
              onClick={() => setActiveTab('booking')}
              className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1 cursor-pointer"
            >
              + Book New <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {appointments.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300">
              <Calendar className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-700">No Appointments Booked Yet</p>
              <p className="text-xs text-slate-500 mt-1">
                Patients or staff can book appointments on the Patient Booking page.
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {appointments.slice(0, 8).map(apt => (
                <div key={apt.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 hover:bg-white transition">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs bg-teal-100 text-teal-800 px-2 py-0.5 rounded">
                        {apt.tokenNo}
                      </span>
                      <span className="font-bold text-slate-900 text-sm">{apt.patientName}</span>
                      <span className="text-xs text-slate-500">({apt.patientAge} yrs)</span>
                    </div>
                    
                    <p className="text-xs text-rose-700 font-medium mt-1 flex items-center gap-1">
                      <HeartPulse className="w-3 h-3 text-rose-500" /> Disease: {apt.disease}
                    </p>

                    <p className="text-xs text-slate-600 mt-0.5">
                      Doctor: <strong className="text-slate-800">{apt.doctorName}</strong> ({apt.doctorRoom})
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0 text-xs">
                    <span className="inline-block px-2 py-1 rounded bg-slate-200 font-medium text-slate-700">
                      {apt.timeSlot}
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1">{apt.department}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Patients Management (Admitted, OPD, Discharged) */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <Bed className="w-5 h-5 text-indigo-600" /> Patient Records & Actions
              </h3>
              <p className="text-xs text-slate-500">Manage admitted, OPD & discharged patient records</p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-[11px] font-bold">
              {(['All', 'Admitted (IPD)', 'Discharged', 'OPD Consultation'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setPatientFilter(f)}
                  className={`px-2 py-1 rounded-lg transition ${
                    patientFilter === f ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f === 'Admitted (IPD)' ? 'Admitted' : f === 'OPD Consultation' ? 'OPD' : f}
                </button>
              ))}
            </div>
          </div>

          {filteredPatients.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300">
              <Users className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-700">No Patients in "{patientFilter}"</p>
              <p className="text-xs text-slate-500 mt-1">
                Add patients or change filter tab to view other patient records.
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {filteredPatients.map(pat => (
                <div key={pat.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 hover:bg-white transition">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">{pat.name}</span>
                      <span className="text-xs text-slate-500">({pat.gender}, {pat.age} yrs)</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        pat.status === 'Admitted (IPD)' ? 'bg-indigo-100 text-indigo-800' :
                        pat.status === 'Discharged' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                        'bg-teal-100 text-teal-800'
                      }`}>
                        {pat.status}
                      </span>
                    </div>

                    <p className="text-xs text-rose-700 font-medium mt-1">
                      Disease: <strong>{pat.disease}</strong>
                    </p>

                    <p className="text-xs text-slate-600 mt-0.5">
                      Doctor: {pat.assignedDoctorName || 'On Duty'} {pat.bedNo && `• Bed: ${pat.bedNo}`}
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0 text-xs space-y-1">
                    <span className="font-bold text-slate-800 block">₹{pat.dailyBedRate}/24hr</span>
                    
                    <div className="flex items-center justify-end gap-1.5 pt-1">
                      <button
                        onClick={() => setInvoicePatient(pat)}
                        title="Print Medical Invoice"
                        className="px-2 py-1 rounded bg-teal-100 hover:bg-teal-200 text-teal-800 font-bold text-[11px] flex items-center gap-1 transition cursor-pointer"
                      >
                        <Printer className="w-3 h-3" /> Invoice
                      </button>

                      {pat.status === 'Admitted (IPD)' && (
                        <button
                          onClick={() => dischargePatient(pat.id)}
                          className="px-2 py-1 rounded bg-indigo-100 hover:bg-indigo-200 text-indigo-800 font-bold text-[11px] transition cursor-pointer"
                        >
                          Discharge
                        </button>
                      )}

                      <button
                        onClick={() => handleDeletePatient(pat)}
                        title="Delete Patient Record"
                        className="px-2 py-1 rounded bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] flex items-center gap-1 transition cursor-pointer shadow-sm"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Doctor Staff Directory Section on Admin Dashboard */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-teal-600" /> Doctors Directory & Quick Removal
            </h3>
            <p className="text-xs text-slate-500">Manage hospital doctor profiles directly from admin panel</p>
          </div>
          <button
            onClick={onOpenAddDoctor}
            className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1 cursor-pointer"
          >
            + Add Doctor
          </button>
        </div>

        {doctors.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300">
            <Stethoscope className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700">No Doctors Registered</p>
            <p className="text-xs text-slate-500 mt-1">
              Add doctor profiles using "+ Add Doctor" button.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {doctors.map(doc => (
              <div key={doc.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 hover:bg-white transition">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{doc.name}</h4>
                  <p className="text-xs text-teal-700 font-medium">{doc.specialization}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Room: {doc.roomNo} • {doc.status}</p>
                </div>

                <button
                  onClick={() => handleDeleteDoctor(doc.id)}
                  title="Delete Doctor"
                  className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1 transition shadow-sm cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Invoice Modal */}
      <InvoiceModal 
        isOpen={!!invoicePatient}
        onClose={() => setInvoicePatient(null)}
        patient={invoicePatient}
      />

    </div>
  );
};
