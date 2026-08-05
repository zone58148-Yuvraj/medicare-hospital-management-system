import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { 
  Inbox, 
  Stethoscope, 
  Clock, 
  User, 
  HeartPulse, 
  CheckCircle, 
  Bell, 
  Search,
  CheckCheck,
  MailOpen,
  Send
} from 'lucide-react';

export const DoctorInboxView: React.FC = () => {
  const { doctors, messages, markMessageRead } = useHospital();
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('All');
  const [filterUnreadOnly, setFilterUnreadOnly] = useState<boolean>(false);

  const filteredMessages = messages.filter(msg => {
    const matchesDoc = selectedDoctorId === 'All' || msg.doctorId === selectedDoctorId;
    const matchesUnread = !filterUnreadOnly || !msg.read;
    return matchesDoc && matchesUnread;
  });

  const unreadTotal = messages.filter(m => !m.read).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
            <Inbox className="w-4 h-4" /> Live Doctor Messaging Center
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Doctor Notifications & Inbox
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Automated alerts sent directly to doctors when a patient completes consultation booking
          </p>
        </div>

        {/* Doctor Selector Filter */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200 text-xs font-medium">
            <Stethoscope className="w-4 h-4 text-teal-600" />
            <span>Select Doctor:</span>
            <select
              value={selectedDoctorId}
              onChange={(e) => setSelectedDoctorId(e.target.value)}
              className="bg-white px-2 py-1 rounded border border-slate-300 text-slate-800 font-semibold focus:outline-none"
            >
              <option value="All">All Doctors ({doctors.length})</option>
              {doctors.map(d => (
                <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setFilterUnreadOnly(!filterUnreadOnly)}
            className={`px-3 py-2 rounded-xl text-xs font-bold border transition ${
              filterUnreadOnly
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }`}
          >
            Unread Only ({unreadTotal})
          </button>
        </div>
      </div>

      {/* Messages List */}
      {filteredMessages.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-slate-300 space-y-3 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
            <Inbox className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No Messages in Doctor Inbox</h3>
          <p className="text-xs text-slate-500">
            When patients submit an appointment form with an available doctor, automated notifications will immediately land here in real-time.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map(msg => (
            <div 
              key={msg.id}
              className={`p-5 rounded-2xl border transition shadow-sm ${
                msg.read 
                  ? 'bg-white border-slate-200' 
                  : 'bg-indigo-50/60 border-indigo-200 shadow'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${
                    msg.read ? 'bg-slate-100 text-slate-500' : 'bg-indigo-600 text-white shadow-md'
                  }`}>
                    <Bell className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      Doctor Alert: {msg.doctorName}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5" /> Received at {msg.timestamp}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono bg-slate-100 text-slate-800 font-bold px-2.5 py-1 rounded-md border border-slate-200">
                    Token: {msg.appointmentToken}
                  </span>
                  {!msg.read && (
                    <button
                      onClick={() => markMessageRead(msg.id)}
                      className="flex items-center gap-1 text-xs font-bold text-indigo-700 bg-indigo-100 hover:bg-indigo-200 px-3 py-1 rounded-md transition"
                    >
                      <CheckCheck className="w-3.5 h-3.5" /> Mark Read
                    </button>
                  )}
                </div>
              </div>

              {/* Message Content */}
              <div className="mt-4 space-y-2 text-sm text-slate-800">
                <p className="font-semibold text-slate-900 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  "{msg.messageText}"
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-2">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <User className="w-4 h-4 text-teal-600" />
                    <span>Patient: <strong className="text-slate-900">{msg.patientName}</strong></span>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-700">
                    <HeartPulse className="w-4 h-4 text-rose-500" />
                    <span>Disease: <strong className="text-slate-900">{msg.disease}</strong></span>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-700">
                    <Clock className="w-4 h-4 text-indigo-600" />
                    <span>Time Slot: <strong className="text-slate-900">{msg.timeSlot}</strong></span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
