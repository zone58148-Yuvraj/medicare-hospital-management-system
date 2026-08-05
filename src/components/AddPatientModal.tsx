import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { PatientStatus } from '../types';
import { X, UserPlus, HeartPulse, Bed, ShieldAlert } from 'lucide-react';

interface AddPatientModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddPatientModal: React.FC<AddPatientModalProps> = ({ isOpen, onClose }) => {
  const { doctors, addPatientManually } = useHospital();

  const [name, setName] = useState('');
  const [age, setAge] = useState<number>(30);
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [contact, setContact] = useState('');
  const [disease, setDisease] = useState('');
  const [departmentNeeded, setDepartmentNeeded] = useState('General Medicine');
  const [assignedDoctorId, setAssignedDoctorId] = useState('');
  const [status, setStatus] = useState<PatientStatus>('Admitted (IPD)');
  const [bedNo, setBedNo] = useState('Bed-A12');
  const [dailyBedRate, setDailyBedRate] = useState<number>(1500);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !disease.trim()) return;

    const selectedDoc = doctors.find(d => d.id === assignedDoctorId);

    addPatientManually({
      name,
      age: Number(age) || 25,
      gender,
      contact: contact || '+91 98000 11111',
      emergencyContact: contact || '+91 98000 11111',
      disease,
      departmentNeeded,
      preferredTimeSlot: 'Immediate Admission',
      admissionDate: new Date().toISOString(),
      assignedDoctorId: selectedDoc?.id,
      assignedDoctorName: selectedDoc?.name || 'Duty Medical Officer',
      status,
      bedNo: status === 'Admitted (IPD)' ? bedNo : undefined,
      dailyBedRate: Number(dailyBedRate) || 1500,
      otherCharges: 0
    });

    // Reset
    setName('');
    setDisease('');
    setContact('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden text-slate-800 my-8">
        
        {/* Header */}
        <div className="bg-indigo-900 text-white px-6 py-4 flex items-center justify-between border-b border-indigo-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Manual Patient Admission & Entry</h3>
              <p className="text-xs text-indigo-200">Register new patient, illness & bed allocation</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-indigo-300 hover:text-white hover:bg-indigo-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-sm">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Patient Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Patient Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Anil Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800"
              />
            </div>

            {/* Age & Gender */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Age *
                </label>
                <input
                  type="number"
                  min="0"
                  max="120"
                  required
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Gender
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 bg-white"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Disease / Condition */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <HeartPulse className="w-3.5 h-3.5 text-rose-500" /> Disease / Medical Complaint / Issue *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. High Fever & Malaria, Accident Injury, Cardiac Chest Pain, Fracture"
                value={disease}
                onChange={(e) => setDisease(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 font-medium"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                placeholder="+91 98765 00000"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800"
              />
            </div>

            {/* Department Needed */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Department Needed
              </label>
              <select
                value={departmentNeeded}
                onChange={(e) => setDepartmentNeeded(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 bg-white"
              >
                <option value="General Medicine">General Medicine (Fever, Flu, Malaria)</option>
                <option value="Cardiology">Cardiology (Heart, Chest Pain)</option>
                <option value="Orthopedics">Orthopedics (Bones, Joint, Fracture)</option>
                <option value="Emergency & Trauma">Emergency & Trauma (Accident, Critical)</option>
                <option value="Neurology">Neurology (Brain, Spine)</option>
                <option value="Pediatrics">Pediatrics (Children)</option>
                <option value="General Surgery">General Surgery</option>
              </select>
            </div>

            {/* Assign Doctor */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Assign Doctor (Optional)
              </label>
              <select
                value={assignedDoctorId}
                onChange={(e) => setAssignedDoctorId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 bg-white"
              >
                <option value="">-- Auto Duty Doctor --</option>
                {doctors.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.specialization}) - [{d.status}]
                  </option>
                ))}
              </select>
            </div>

            {/* Admission Status */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Status / Type
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PatientStatus)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 bg-white"
              >
                <option value="Admitted (IPD)">Admitted in Hospital (IPD)</option>
                <option value="OPD Consultation">OPD Consultation Only</option>
              </select>
            </div>

            {/* Bed No */}
            {status === 'Admitted (IPD)' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Bed className="w-3.5 h-3.5 text-indigo-600" /> Bed / Ward Number
                </label>
                <input
                  type="text"
                  placeholder="e.g. Bed-B04 or ICU-02"
                  value={bedNo}
                  onChange={(e) => setBedNo(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800"
                />
              </div>
            )}

            {/* 24-Hour Bed Rate */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                24-Hour Room/Bed Rate (₹ per day)
              </label>
              <input
                type="number"
                min="0"
                value={dailyBedRate}
                onChange={(e) => setDailyBedRate(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800"
              />
            </div>

          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-md transition"
            >
              Register Patient
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
