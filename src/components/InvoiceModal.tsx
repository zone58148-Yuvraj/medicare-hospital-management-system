import React from 'react';
import { Patient } from '../types';
import { 
  Building2, 
  Printer, 
  X, 
  CheckCircle2, 
  Clock, 
  Receipt,
  HeartPulse,
  User,
  Stethoscope,
  ShieldCheck
} from 'lucide-react';

interface InvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  patient: Patient | null;
  extraMedicineCost?: number;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ 
  isOpen, 
  onClose, 
  patient, 
  extraMedicineCost = 500 
}) => {
  if (!isOpen || !patient) return null;

  // Calculate 24-hour stay breakdown
  const start = new Date(patient.admissionDate || Date.now());
  const end = patient.dischargeDate ? new Date(patient.dischargeDate) : new Date();
  
  const diffMs = Math.max(0, end.getTime() - start.getTime());
  let hoursStayed = Math.ceil(diffMs / (1000 * 60 * 60));
  if (hoursStayed === 0) hoursStayed = 1;

  const days24hr = Math.max(1, Math.ceil(hoursStayed / 24));
  const bedRate = patient.dailyBedRate || 1500;
  const totalBedCost = days24hr * bedRate;
  const docConsultationFee = 800;
  const totalPayable = totalBedCost + docConsultationFee + extraMedicineCost;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in no-print-backdrop">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden text-slate-800 my-8 max-h-[90vh] flex flex-col">
        
        {/* Modal Top Control Bar (Hidden on print) */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between no-print border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-base text-white">Medical Invoice & Discharge Bill</h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow transition cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Print Invoice
            </button>
            <button 
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Area */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 printable-area bg-white">
          
          {/* Hospital Brand & Tax Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start border-b-2 border-slate-900 pb-6 gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-teal-600 text-white font-bold flex items-center justify-center shadow">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900 tracking-tight">MediCare Super Speciality Hospital</h2>
                  <p className="text-xs text-slate-500">NABH Accredited Tertiary Healthcare Center</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                124 Healthcare Boulevard, Medical Enclave • Helpline 24x7: +91 1800 123 4567
              </p>
            </div>

            <div className="text-left sm:text-right">
              <span className="inline-block px-3 py-1 rounded-full bg-teal-100 text-teal-900 font-bold text-xs uppercase tracking-wider">
                Official Medical Invoice
              </span>
              <p className="text-xs font-mono text-slate-600 mt-2">
                Invoice ID: <span className="font-bold text-slate-900">INV-{patient.tokenNo}</span>
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Date: {new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}
              </p>
            </div>
          </div>

          {/* Patient Details & Admission Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
            <div>
              <p className="text-slate-400 font-semibold uppercase text-[10px]">Patient Information</p>
              <p className="font-bold text-slate-900 text-sm mt-0.5">{patient.name}</p>
              <p className="text-slate-600">{patient.gender}, {patient.age} Yrs • {patient.contact}</p>
              <p className="text-slate-500 mt-0.5">Status: <strong className="text-slate-800">{patient.status}</strong></p>
            </div>

            <div>
              <p className="text-slate-400 font-semibold uppercase text-[10px]">Diagnosis & Department</p>
              <p className="font-bold text-rose-700 text-sm mt-0.5">{patient.disease}</p>
              <p className="text-slate-600">Dept: {patient.departmentNeeded}</p>
              <p className="text-slate-500 mt-0.5">Bed / Room: <strong className="text-slate-800">{patient.bedNo || 'General Ward'}</strong></p>
            </div>

            <div>
              <p className="text-slate-400 font-semibold uppercase text-[10px]">Attending Doctor & Token</p>
              <p className="font-bold text-slate-900 text-sm mt-0.5">{patient.assignedDoctorName || 'Duty Medical Officer'}</p>
              <p className="text-slate-600 font-mono">Token No: {patient.tokenNo}</p>
              <p className="text-slate-500 mt-0.5">
                Admission: {new Date(patient.admissionDate).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* 24-Hr Stay Info Box */}
          <div className="bg-teal-50 p-4 rounded-xl border border-teal-200 space-y-1.5 text-xs text-teal-950">
            <div className="flex items-center justify-between font-bold">
              <span className="flex items-center gap-1.5 text-teal-900">
                <Clock className="w-4 h-4 text-teal-700" /> Hospital Stay Duration (24-Hour Cycle):
              </span>
              <span className="font-mono text-sm bg-teal-200/80 px-2.5 py-0.5 rounded text-teal-950">
                {hoursStayed} Hours ({days24hr} x 24-Hr Block)
              </span>
            </div>
            <p className="text-[11px] text-teal-800">
              * Charges are calculated per 24-hour day period. Fractional stay is rounded to the current 24-hour cycle.
            </p>
          </div>

          {/* Itemized Table */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
              Itemized Charge Breakup
            </h4>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 border-b border-slate-200 text-slate-700">
                  <tr>
                    <th className="py-2.5 px-4 font-bold">Service / Description</th>
                    <th className="py-2.5 px-4 font-bold text-center">Rate Unit</th>
                    <th className="py-2.5 px-4 font-bold text-center">Qty / Days</th>
                    <th className="py-2.5 px-4 font-bold text-right">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-900">Doctor OPD/IPD Consultation Fee</td>
                    <td className="py-3 px-4 text-center text-slate-600">₹{docConsultationFee} / Consultation</td>
                    <td className="py-3 px-4 text-center text-slate-600">1</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">₹{docConsultationFee}</td>
                  </tr>

                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      In-Patient Bed / Ward Occupancy ({patient.bedNo || 'General Ward'})
                    </td>
                    <td className="py-3 px-4 text-center text-slate-600">₹{bedRate} / 24 Hours</td>
                    <td className="py-3 px-4 text-center text-slate-600">{days24hr} Days</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">₹{totalBedCost}</td>
                  </tr>

                  {extraMedicineCost > 0 && (
                    <tr>
                      <td className="py-3 px-4 font-semibold text-slate-900">Pharmacy Medicines & Diagnostics</td>
                      <td className="py-3 px-4 text-center text-slate-600">-</td>
                      <td className="py-3 px-4 text-center text-slate-600">1</td>
                      <td className="py-3 px-4 text-right font-bold text-slate-900">₹{extraMedicineCost}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Grand Total Row */}
          <div className="pt-4 border-t-2 border-slate-900 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase">Payment Status</span>
              <p className="text-sm font-bold text-emerald-600 flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-4 h-4" /> Settlement Verified & Paid
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs font-bold text-slate-500 uppercase">Total Net Payable</span>
              <p className="text-2xl font-black text-slate-900">₹{totalPayable}</p>
            </div>
          </div>

          {/* Signatures */}
          <div className="pt-8 flex justify-between items-end text-xs text-slate-500 border-t border-slate-100">
            <div>
              <p className="font-semibold text-slate-700">Patient / Relative Signature</p>
              <div className="h-8 border-b border-dashed border-slate-300 w-40 mt-1"></div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-slate-700">Authorized Billing Officer</p>
              <div className="h-8 border-b border-dashed border-slate-300 w-40 mt-1 ml-auto"></div>
              <p className="text-[10px] text-slate-400 mt-1">MediCare Hospital Billing Desk</p>
            </div>
          </div>

        </div>

        {/* Modal Bottom Actions (Hidden on print) */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between no-print">
          <p className="text-xs text-slate-500 flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-teal-600" /> Official printable invoice document
          </p>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs transition"
            >
              Close
            </button>
            <button
              onClick={handlePrint}
              className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow transition flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Click to Print Invoice
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
