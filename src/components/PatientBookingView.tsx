import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { 
  Calendar, 
  Stethoscope, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Activity, 
  User, 
  ShieldAlert, 
  Sparkles,
  MapPin,
  Check,
  Send,
  UserCheck
} from 'lucide-react';

export const PatientBookingView: React.FC = () => {
  const { doctors, bookAppointment, setActiveTab } = useHospital();

  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState<number | ''>(28);
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [contact, setContact] = useState('');
  const [disease, setDisease] = useState('');
  const [departmentNeeded, setDepartmentNeeded] = useState('General Medicine');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('09:00 AM - 11:00 AM');
  const [preferredDoctorId, setPreferredDoctorId] = useState('');

  // Result Banner / Modal State
  const [bookingResponse, setBookingResponse] = useState<{
    submitted: boolean;
    success: boolean;
    tokenNo?: string;
    doctorName?: string;
    roomNo?: string;
    message: string;
    alertNotice?: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !disease.trim() || !age) return;

    const res = bookAppointment({
      patientName: patientName.trim(),
      age: Number(age),
      gender,
      contact: contact.trim() || '+91 98765 00000',
      disease: disease.trim(),
      departmentNeeded,
      preferredTimeSlot,
      preferredDoctorId: preferredDoctorId || undefined
    });

    if (res.success && res.appointment && res.doctor) {
      setBookingResponse({
        submitted: true,
        success: true,
        tokenNo: res.appointment.tokenNo,
        doctorName: res.doctor.name,
        roomNo: res.doctor.roomNo,
        message: res.message
      });
    } else {
      setBookingResponse({
        submitted: true,
        success: false,
        message: res.message,
        alertNotice: res.alertNotice
      });
    }
  };

  const availableDoctorsCount = doctors.filter(d => d.status === 'Available').length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold border border-teal-500/30">
            <Sparkles className="w-3.5 h-3.5" /> Real-time Doctor Matching Engine
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Book Patient Appointment & Doctor Consultation
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Fill in patient details and illness. Our automated hospital system matches available doctors based on specification, shifts, and current OPD availability.
          </p>
        </div>

        {/* Live Doctor Status Pill */}
        <div className="mt-4 sm:mt-0 sm:absolute sm:right-8 sm:top-1/2 sm:-translate-y-1/2 bg-slate-950/80 p-4 rounded-xl border border-slate-700/80 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping absolute" />
              <div className="w-3 h-3 rounded-full bg-emerald-500 relative" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Available Doctors Now</p>
              <p className="text-xl font-extrabold text-white">
                {availableDoctorsCount} <span className="text-xs font-normal text-slate-400">/ {doctors.length} Total</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Booking Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-200">
          
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-teal-600" /> Patient Consultation Registration
              </h3>
              <p className="text-xs text-slate-500">Enter disease details for automatic doctor matching</p>
            </div>
          </div>

          {/* Response Alert Card (If Form Submitted) */}
          {bookingResponse?.submitted && (
            <div className={`mb-6 p-5 rounded-xl border ${
              bookingResponse.success 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950' 
                : 'bg-rose-50 border-rose-300 text-rose-950'
            } animate-fade-in`}>
              
              {bookingResponse.success ? (
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-base text-emerald-900">
                        Appointment Confirmed Successfully!
                      </h4>
                      <p className="text-sm text-emerald-800 mt-1">
                        Token Number: <span className="font-mono font-bold bg-emerald-200 text-emerald-950 px-2 py-0.5 rounded">{bookingResponse.tokenNo}</span>
                      </p>
                      <p className="text-sm text-emerald-800 mt-1">
                        Assigned Doctor: <span className="font-semibold">{bookingResponse.doctorName}</span> ({bookingResponse.roomNo})
                      </p>
                    </div>
                  </div>

                  <div className="bg-emerald-100/80 p-3 rounded-lg text-xs text-emerald-900 flex flex-wrap items-center justify-between gap-2">
                    <span>📩 Automated alert message sent to doctor inbox & hospital records!</span>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setActiveTab('billing')} 
                        className="underline font-bold text-emerald-950 hover:text-emerald-700"
                      >
                        Print Medical Invoice
                      </button>
                      <button 
                        onClick={() => setActiveTab('inbox')} 
                        className="underline font-bold text-emerald-950 hover:text-emerald-700"
                      >
                        View Inbox
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-base text-rose-900">
                        Appointment Scheduling Failed
                      </h4>
                      {/* Exact English message as requested */}
                      <p className="text-sm font-semibold text-rose-800 mt-1 bg-rose-100/80 p-2.5 rounded-lg border border-rose-200">
                        "{bookingResponse.message}"
                      </p>
                      {/* Alert notice */}
                      <div className="mt-2 text-xs font-semibold text-rose-700 bg-rose-200/60 p-2 rounded flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 flex-shrink-0 text-rose-600" />
                        <span>{bookingResponse.alertNotice}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => setBookingResponse(null)}
                className="mt-4 text-xs font-bold underline text-slate-700 hover:text-slate-900"
              >
                Book Another Appointment
              </button>

            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 text-sm">
            
            {/* Patient Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Patient Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                />
              </div>
            </div>

            {/* Age, Gender & Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Age *
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  max="120"
                  placeholder="e.g. 32"
                  value={age}
                  onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Gender
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white font-medium"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Contact Number
                </label>
                <input
                  type="text"
                  placeholder="+91 98765 00000"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                />
              </div>
            </div>

            {/* Disease / Complaint (Accident, Fever, Malaria, Heart issue, etc.) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center justify-between">
                <span>Disease / Illness / Medical Complaint *</span>
                <span className="text-[11px] font-normal text-slate-500">e.g. Accident, Fever, Malaria, Chest pain</span>
              </label>
              <div className="space-y-2">
                <input
                  type="text"
                  required
                  placeholder="Specify illness (e.g. Severe Fever & Malaria, Accident Fracture, Cardiac pain...)"
                  value={disease}
                  onChange={(e) => setDisease(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                />

                {/* Quick Disease Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['High Fever & Flu', 'Malaria Test', 'Accident / Emergency', 'Chest & Heart Pain', 'Bone Fracture / Pain', 'Severe Stomach Pain'].map(tag => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setDisease(tag);
                        if (tag.includes('Fever') || tag.includes('Malaria')) setDepartmentNeeded('General Medicine');
                        if (tag.includes('Accident')) setDepartmentNeeded('Emergency & Trauma');
                        if (tag.includes('Heart') || tag.includes('Chest')) setDepartmentNeeded('Cardiology');
                        if (tag.includes('Bone') || tag.includes('Fracture')) setDepartmentNeeded('Orthopedics');
                      }}
                      className="text-[11px] px-2.5 py-1 rounded-md bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-700 border border-slate-200 transition"
                    >
                      + {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Department Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Required Department *
                </label>
                <select
                  value={departmentNeeded}
                  onChange={(e) => setDepartmentNeeded(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white font-medium"
                >
                  <option value="General Medicine">General Medicine (Fever, Flu, Malaria)</option>
                  <option value="Cardiology">Cardiology (Heart, Chest Pain)</option>
                  <option value="Orthopedics">Orthopedics (Bones, Fracture, Joints)</option>
                  <option value="Emergency & Trauma">Emergency & Trauma (Accidents)</option>
                  <option value="Neurology">Neurology (Brain, Head Injury)</option>
                  <option value="Pediatrics">Pediatrics (Children Care)</option>
                  <option value="General Surgery">General Surgery</option>
                  <option value="Dermatology">Dermatology (Skin)</option>
                  <option value="ENT (Ear, Nose, Throat)">ENT (Ear, Nose, Throat)</option>
                </select>
              </div>

              {/* Time Slot */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Preferred Time Slot *
                </label>
                <select
                  value={preferredTimeSlot}
                  onChange={(e) => setPreferredTimeSlot(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white font-medium"
                >
                  <option value="09:00 AM - 11:00 AM">Morning (09:00 AM - 11:00 AM)</option>
                  <option value="11:00 AM - 01:00 PM">Late Morning (11:00 AM - 01:00 PM)</option>
                  <option value="02:00 PM - 04:00 PM">Afternoon (02:00 PM - 04:00 PM)</option>
                  <option value="05:00 PM - 08:00 PM">Evening (05:00 PM - 08:00 PM)</option>
                  <option value="Immediate Emergency">Immediate Emergency (24/7)</option>
                </select>
              </div>
            </div>

            {/* Optional Specific Doctor Pick */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Select Doctor (Optional - Leave blank for Auto-Match)
              </label>
              <select
                value={preferredDoctorId}
                onChange={(e) => setPreferredDoctorId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white font-medium"
              >
                <option value="">-- Auto Match Available Doctor --</option>
                {doctors.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.specialization}) - [{d.status}] - Room {d.roomNo}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-base shadow-lg shadow-teal-600/20 transition flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Submit Appointment & Check Doctor Availability
              </button>
            </div>

          </form>

        </div>

        {/* Right Column: Live Doctor Status & Instructions */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Added Doctors List */}
          <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 flex items-center gap-2 text-base">
                <Stethoscope className="w-5 h-5 text-teal-600" /> Current Hospital Doctors
              </h3>
              <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-semibold">
                {doctors.length} Doctors
              </span>
            </div>

            {doctors.length === 0 ? (
              <div className="p-6 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300 space-y-2">
                <ShieldAlert className="w-8 h-8 text-amber-500 mx-auto" />
                <p className="font-bold text-slate-800 text-sm">No Doctors Added Yet</p>
                <p className="text-xs text-slate-500">
                  Hospital staff must add doctors first to enable appointments.
                </p>
                <button
                  onClick={() => setActiveTab('doctors')}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 bg-teal-100 px-3 py-1.5 rounded-lg hover:bg-teal-200"
                >
                  + Add Doctors Now
                </button>
              </div>
            ) : (
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {doctors.map(doc => (
                  <div key={doc.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white transition flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm truncate">{doc.name}</span>
                        <span className="text-[10px] bg-slate-200 text-slate-700 font-mono px-1.5 py-0.5 rounded">
                          {doc.roomNo}
                        </span>
                      </div>
                      <p className="text-xs text-teal-700 font-medium">{doc.specialization}</p>
                      <p className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                        <Clock className="w-3 h-3 text-slate-400" /> {doc.availableShift}
                      </p>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-bold inline-block ${
                        doc.status === 'Available' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                        doc.status === 'Busy' ? 'bg-amber-100 text-amber-800 border border-amber-300' :
                        doc.status === 'In Surgery' ? 'bg-rose-100 text-rose-800 border border-rose-300' :
                        'bg-slate-100 text-slate-600 border border-slate-300'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Logic & Workflow Info Box */}
          <div className="bg-slate-900 text-slate-200 rounded-2xl p-6 shadow-md border border-slate-800 space-y-3 text-xs">
            <h4 className="font-bold text-sm text-teal-300 flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-400" /> Appointment Logic
            </h4>
            <ul className="space-y-2 list-disc list-inside text-slate-300">
              <li>Doctor details must be added manually by hospital staff.</li>
              <li>When a patient selects a disease & department, available doctors are matched instantly.</li>
              <li>If the doctor is available, an instant booking token is generated and a message is routed to that doctor's dashboard inbox.</li>
              <li>If no doctor is free, the exact message <span className="text-amber-300 font-mono">"Doctor is currently busy or unavailable..."</span> will be displayed with an alert popup to retry.</li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
};
