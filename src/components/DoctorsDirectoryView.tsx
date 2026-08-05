import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { DoctorStatus } from '../types';
import { 
  Stethoscope, 
  Search, 
  Plus, 
  Clock, 
  DoorClosed, 
  Phone, 
  Mail, 
  CheckCircle2, 
  AlertCircle, 
  XCircle, 
  UserCheck, 
  DollarSign, 
  Trash2,
  Filter,
  Users
} from 'lucide-react';

interface DoctorsDirectoryViewProps {
  onOpenAddDoctor: () => void;
}

export const DoctorsDirectoryView: React.FC<DoctorsDirectoryViewProps> = ({ onOpenAddDoctor }) => {
  const { doctors, searchQuery, setSearchQuery, updateDoctorStatus, deleteDoctor, appointments } = useHospital();
  const [selectedDept, setSelectedDept] = useState<string>('All');

  // Filter logic
  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.roomNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.status.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept = selectedDept === 'All' || doc.specialization.toLowerCase().includes(selectedDept.toLowerCase());

    return matchesSearch && matchesDept;
  });

  const departments = ['All', 'Cardiology', 'Orthopedics', 'Emergency & Trauma', 'General Medicine', 'Neurology', 'Pediatrics', 'General Surgery'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Stethoscope className="w-7 h-7 text-teal-600" /> Doctors Directory & Live Availability
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage hospital medical staff, departments, room numbers, and OPD shift schedules
          </p>
        </div>

        <button
          onClick={onOpenAddDoctor}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm shadow-md transition"
        >
          <Plus className="w-5 h-5" /> Add New Doctor
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Department Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-slate-400 mr-1 flex-shrink-0" />
          {departments.map(dept => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                selectedDept === dept
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Doctor Count badge */}
        <div className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
          Showing <span className="text-teal-700 font-bold">{filteredDoctors.length}</span> of {doctors.length} Doctors
        </div>

      </div>

      {/* Grid of Doctors */}
      {filteredDoctors.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-slate-300 space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
            <Stethoscope className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No Doctors Found</h3>
          <p className="text-xs text-slate-500">
            {doctors.length === 0 
              ? "No doctors have been added to the hospital directory yet. Click below to manually add doctor profile details!" 
              : "No doctor matches your search query or department filter."}
          </p>
          <button
            onClick={onOpenAddDoctor}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shadow transition"
          >
            <Plus className="w-4 h-4" /> Add Doctor Profile
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map(doc => {
            const doctorAppointments = appointments.filter(a => a.doctorId === doc.id);

            return (
              <div 
                key={doc.id}
                className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition flex flex-col justify-between space-y-4 relative overflow-hidden group"
              >
                {/* Top Row: Name & Status */}
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg group-hover:text-teal-700 transition">
                        {doc.name}
                      </h3>
                      <p className="text-xs font-semibold text-teal-600 mt-0.5">
                        {doc.specialization}
                      </p>
                    </div>

                    <button
                      onClick={() => deleteDoctor(doc.id)}
                      className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1 transition shadow-sm cursor-pointer"
                      title="Delete doctor profile"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>

                  {/* Qualification & Experience */}
                  <p className="text-xs text-slate-500 mt-2 font-medium">
                    {doc.qualification} • {doc.experienceYears} Years Exp
                  </p>
                </div>

                {/* Status Toggle Bar */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-600">Current Status:</span>
                    <span className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                      doc.status === 'Available' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                      doc.status === 'Busy' ? 'bg-amber-100 text-amber-800 border border-amber-300' :
                      doc.status === 'In Surgery' ? 'bg-rose-100 text-rose-800 border border-rose-300' :
                      'bg-slate-200 text-slate-700'
                    }`}>
                      {doc.status}
                    </span>
                  </div>

                  {/* Quick Toggle Select */}
                  <select
                    value={doc.status}
                    onChange={(e) => updateDoctorStatus(doc.id, e.target.value as DoctorStatus)}
                    className="w-full text-xs py-1.5 px-2 rounded border border-slate-300 bg-white font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="Available">Set: Available (Free)</option>
                    <option value="Busy">Set: Busy (In Consultation)</option>
                    <option value="In Surgery">Set: In Surgery (OT)</option>
                    <option value="On Leave">Set: On Leave</option>
                  </select>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1 border-t border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <DoorClosed className="w-3.5 h-3.5 text-teal-600" />
                    <span>Room: <strong className="text-slate-800">{doc.roomNo}</strong></span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-teal-600" />
                    <span className="truncate">{doc.availableShift}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{doc.contact}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                    <span>₹{doc.consultationFee} Fee</span>
                  </div>
                </div>

                {/* Appointments Count Footer */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1 font-semibold text-slate-700">
                    <Users className="w-3.5 h-3.5 text-indigo-600" /> {doctorAppointments.length} Appointments Assigned
                  </span>
                  <span className="text-[11px] text-slate-400">Rate: ₹{doc.perDayFee}/day</span>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
