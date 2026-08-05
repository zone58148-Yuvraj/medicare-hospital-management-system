import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { DoctorStatus, Specialization } from '../types';
import { X, Stethoscope, Clock, ShieldCheck, DollarSign, DoorClosed } from 'lucide-react';

interface AddDoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SPECIALIZATIONS: Specialization[] = [
  'General Medicine',
  'Cardiology',
  'Orthopedics',
  'Neurology',
  'Pediatrics',
  'Emergency & Trauma',
  'General Surgery',
  'Dermatology',
  'ENT (Ear, Nose, Throat)',
  'Gynecology',
  'Pulmonology',
  'Other'
];

export const AddDoctorModal: React.FC<AddDoctorModalProps> = ({ isOpen, onClose }) => {
  const { addDoctor } = useHospital();

  const [name, setName] = useState('');
  const [specialization, setSpecialization] = useState<Specialization>('General Medicine');
  const [customSpec, setCustomSpec] = useState('');
  const [qualification, setQualification] = useState('');
  const [experienceYears, setExperienceYears] = useState<number>(5);
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [roomNo, setRoomNo] = useState('OPD-101');
  const [availableShift, setAvailableShift] = useState('09:00 - 14:00');
  const [status, setStatus] = useState<DoctorStatus>('Available');
  const [perDayFee, setPerDayFee] = useState<number>(2000);
  const [consultationFee, setConsultationFee] = useState<number>(600);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const finalSpec = specialization === 'Other' && customSpec ? customSpec : specialization;

    addDoctor({
      name: name.startsWith('Dr.') ? name : `Dr. ${name}`,
      specialization: finalSpec,
      qualification: qualification || 'MBBS, MD',
      experienceYears: Number(experienceYears) || 1,
      contact: contact || '+91 98000 00000',
      email: email || `${name.toLowerCase().replace(/[^a-z]/g, '')}@medicare.com`,
      roomNo: roomNo || 'OPD-101',
      availableShift,
      startHour: 9,
      endHour: 17,
      status,
      perDayFee: Number(perDayFee) || 2000,
      consultationFee: Number(consultationFee) || 600
    });

    // Reset
    setName('');
    setQualification('');
    setContact('');
    setEmail('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden text-slate-800 my-8">
        
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-teal-500/20 text-teal-400 border border-teal-500/30">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Add New Doctor to Hospital</h3>
              <p className="text-xs text-slate-400">Fill in doctor details & schedule for patient assignment</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-sm">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Doctor Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Doctor Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Dr. Ramesh Kumar"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            {/* Specialization / Department */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Specialization / Department *
              </label>
              <select
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value as Specialization)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 bg-white"
              >
                {SPECIALIZATIONS.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            {specialization === 'Other' && (
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Custom Specialization Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Nephrology"
                  value={customSpec}
                  onChange={(e) => setCustomSpec(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                />
              </div>
            )}

            {/* Qualification */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Degrees & Qualification
              </label>
              <input
                type="text"
                placeholder="e.g. MBBS, MD, MS"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            {/* Experience */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Experience (Years)
              </label>
              <input
                type="number"
                min="0"
                max="50"
                value={experienceYears}
                onChange={(e) => setExperienceYears(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            {/* Contact */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                placeholder="+91 98765 43210"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            {/* OPD Room No */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <DoorClosed className="w-3.5 h-3.5 text-teal-600" /> Room / Cabinet No
              </label>
              <input
                type="text"
                placeholder="e.g. OPD-104 or ER-02"
                value={roomNo}
                onChange={(e) => setRoomNo(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            {/* Shift / Hours */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-teal-600" /> Available Shift Slot
              </label>
              <select
                value={availableShift}
                onChange={(e) => setAvailableShift(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 bg-white"
              >
                <option value="09:00 - 13:00">Morning (09:00 - 13:00)</option>
                <option value="14:00 - 18:00">Evening (14:00 - 18:00)</option>
                <option value="18:00 - 22:00">Night (18:00 - 22:00)</option>
                <option value="09:00 - 17:00">Full Day (09:00 - 17:00)</option>
                <option value="24 Hours Emergency">24 Hours Emergency Duty</option>
              </select>
            </div>

            {/* Initial Availability Status */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600" /> Availability Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as DoctorStatus)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 bg-white font-medium"
              >
                <option value="Available" className="text-emerald-600">Available (Free for Appointments)</option>
                <option value="Busy" className="text-amber-600">Busy (Patient In Consultation)</option>
                <option value="In Surgery" className="text-rose-600">In Surgery (Operation Theater)</option>
                <option value="On Leave" className="text-slate-500">On Leave</option>
              </select>
            </div>

            {/* Consultation Fee */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-teal-600" /> Consultation Fee (₹)
              </label>
              <input
                type="number"
                min="0"
                value={consultationFee}
                onChange={(e) => setConsultationFee(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            {/* Daily / 24-Hour Rate */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-teal-600" /> 24-Hour Day Fee Rate (₹)
              </label>
              <input
                type="number"
                min="0"
                value={perDayFee}
                onChange={(e) => setPerDayFee(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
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
              className="px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-semibold shadow-md transition"
            >
              Save Doctor
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
