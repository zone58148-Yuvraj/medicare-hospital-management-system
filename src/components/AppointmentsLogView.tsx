import React from 'react';
import { useHospital } from '../context/HospitalContext';
import { 
  History, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Clock, 
  User, 
  Stethoscope,
  ShieldAlert
} from 'lucide-react';

export const AppointmentsLogView: React.FC = () => {
  const { attemptLogs } = useHospital();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase tracking-wider mb-1">
          <History className="w-4 h-4" /> Hospital Audit & System Log
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900">
          Appointment Matching Logs
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Complete audit history of patient consultation requests, doctor availability checks, and rejection alerts
        </p>
      </div>

      {/* Log List */}
      {attemptLogs.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-slate-300 space-y-2 max-w-lg mx-auto">
          <History className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="font-bold text-slate-800 text-sm">No Appointment Logs Recorded</h3>
          <p className="text-xs text-slate-500">
            Submit a booking request on the Patient Booking page to generate log entries here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {attemptLogs.map(log => (
            <div 
              key={log.id} 
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition ${
                log.outcome === 'Success' 
                  ? 'bg-emerald-50/50 border-emerald-200 text-emerald-950' 
                  : 'bg-rose-50/50 border-rose-200 text-rose-950'
              }`}
            >
              <div className="flex items-start gap-3">
                {log.outcome === 'Success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                )}

                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{log.patientName}</span>
                    <span className="font-semibold text-slate-600">({log.disease})</span>
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                      log.outcome === 'Success' ? 'bg-emerald-200 text-emerald-900' : 'bg-rose-200 text-rose-900'
                    }`}>
                      {log.outcome}
                    </span>
                  </div>

                  <p className="mt-1 font-medium text-slate-800">
                    "{log.message}"
                  </p>

                  {log.assignedDoctor && (
                    <p className="text-teal-700 font-semibold mt-0.5">
                      Assigned Doctor: {log.assignedDoctor}
                    </p>
                  )}
                </div>
              </div>

              <div className="text-right flex-shrink-0 text-slate-500 font-mono text-[11px]">
                <p>Slot: {log.timeSlot}</p>
                <p className="text-slate-400 mt-0.5">{log.timestamp}</p>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
