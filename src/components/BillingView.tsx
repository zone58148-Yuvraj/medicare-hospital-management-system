import React, { useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import { Patient } from '../types';
import { InvoiceModal } from './InvoiceModal';
import { 
  Receipt, 
  Bed, 
  Calculator, 
  Calendar, 
  Clock, 
  DollarSign, 
  Printer, 
  CheckCircle2,
  Building2,
  User,
  Stethoscope,
  HeartPulse,
  Plus,
  Trash2
} from 'lucide-react';

export const BillingView: React.FC = () => {
  const { patients, dischargePatient, deletePatient } = useHospital();
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');
  const [showInvoiceModal, setShowInvoiceModal] = useState<boolean>(false);
  
  // Manual Overrides or custom calculation
  const [manualHours, setManualHours] = useState<number>(24);
  const [extraMedicineCost, setExtraMedicineCost] = useState<number>(500);

  const selectedPatient = patients.find(p => p.id === selectedPatientId) || patients[0];

  const handleDeletePatient = (patient: Patient) => {
    deletePatient(patient.id);
    setSelectedPatientId('');
  };

  // Calculate stay duration based on admissionDate and now (or dischargeDate)
  const calculateStayDetails = (patient?: Patient) => {
    if (!patient) {
      return { hours: 24, days24hr: 1, bedCost: 1500, docCost: 800, total: 2800 };
    }

    const start = new Date(patient.admissionDate || Date.now());
    const end = patient.dischargeDate ? new Date(patient.dischargeDate) : new Date();
    
    const diffMs = Math.max(0, end.getTime() - start.getTime());
    let hoursStayed = Math.ceil(diffMs / (1000 * 60 * 60));
    
    // Default to at least 1 hour if just registered
    if (hoursStayed === 0) hoursStayed = 1;

    // 24-hour per day calculation logic (e.g. 1-24 hrs = 1 day charge, 25-48 hrs = 2 days charge)
    const days24hr = Math.max(1, Math.ceil(hoursStayed / 24));
    const bedRate = patient.dailyBedRate || 1500;
    const totalBedCost = days24hr * bedRate;
    const docConsultationFee = 800; // default consultation charge
    const totalPayable = totalBedCost + docConsultationFee + extraMedicineCost;

    return {
      hours: hoursStayed,
      days24hr,
      bedRate,
      bedCost: totalBedCost,
      docCost: docConsultationFee,
      total: totalPayable
    };
  };

  const stayStats = calculateStayDetails(selectedPatient);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase tracking-wider mb-1">
            <Receipt className="w-4 h-4" /> 24-Hour Patient Stay & Billing Calculator
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Hospital Billing Counter & Invoice
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Calculates patient stay per 24-hour daily rate, doctor consultation charges, and generates printable discharge bills
          </p>
        </div>

        {selectedPatient && (
          <button
            onClick={() => setShowInvoiceModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow transition cursor-pointer"
          >
            <Printer className="w-4 h-4 text-teal-400" /> Print Medical Invoice
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Select Patient & Calculator Controls */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2 pb-3 border-b border-slate-100">
              <Calculator className="w-5 h-5 text-teal-600" /> Select Patient for Bill Generation
            </h3>

            {patients.length === 0 ? (
              <p className="text-xs text-slate-500 p-4 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                No patients registered in the system yet. Add a patient first to calculate their 24-hour stay bill.
              </p>
            ) : (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-700">Choose Patient Record:</label>
                <select
                  value={selectedPatient?.id || ''}
                  onChange={(e) => setSelectedDoctorOrPatient(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-semibold text-slate-800 bg-white text-sm"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.disease}) - [{p.status}]
                    </option>
                  ))}
                </select>

                {selectedPatient && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Patient Token:</span>
                      <strong className="font-mono text-slate-900">{selectedPatient.tokenNo}</strong>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Disease/Illness:</span>
                      <strong className="text-rose-700">{selectedPatient.disease}</strong>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Admission Date/Time:</span>
                      <strong className="text-slate-800">
                        {new Date(selectedPatient.admissionDate).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                      </strong>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">24-Hr Daily Bed Rate:</span>
                      <strong className="text-emerald-700">₹{selectedPatient.dailyBedRate} / 24 Hours</strong>
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-slate-200">
                      <button
                        onClick={() => setShowInvoiceModal(true)}
                        className="text-teal-700 font-bold hover:underline flex items-center gap-1"
                      >
                        <Printer className="w-3.5 h-3.5" /> Print Invoice
                      </button>

                      <button
                        onClick={() => handleDeletePatient(selectedPatient)}
                        className="text-rose-600 font-bold hover:underline flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove Patient
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Extra Charges Input */}
            <div className="pt-3 border-t border-slate-100 space-y-3">
              <label className="block text-xs font-bold text-slate-700">
                Additional Medicines & Test Charges (₹)
              </label>
              <input
                type="number"
                min="0"
                value={extraMedicineCost}
                onChange={(e) => setExtraMedicineCost(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 font-semibold text-slate-800"
              />
            </div>

            {selectedPatient && selectedPatient.status === 'Admitted (IPD)' && (
              <button
                onClick={() => dischargePatient(selectedPatient.id)}
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow transition"
              >
                Mark Patient Discharged & Finalize Bill
              </button>
            )}

          </div>

        </div>

        {/* Right Column: Printable Itemized Receipt Card */}
        <div className="lg:col-span-7">
          {selectedPatient ? (
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 space-y-6 text-slate-800 printable-area">
              
              {/* Receipt Header */}
              <div className="flex justify-between items-start pb-6 border-b-2 border-slate-900">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-teal-600 text-white font-bold flex items-center justify-center">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl font-extrabold text-slate-900">MediCare Super Speciality Hospital</h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">124 Healthcare Boulevard, Medical Enclave • Emergency 24x7</p>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold bg-teal-100 text-teal-800 px-3 py-1 rounded-full uppercase tracking-wider">
                    Official Invoice
                  </span>
                  <p className="text-xs font-mono text-slate-500 mt-2">
                    Date: {new Date().toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Patient & Doctor Info Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
                <div>
                  <p className="text-slate-400 font-semibold uppercase text-[10px]">Patient Name</p>
                  <p className="font-bold text-slate-900 text-sm">{selectedPatient.name}</p>
                  <p className="text-slate-500">{selectedPatient.gender}, {selectedPatient.age} Yrs</p>
                </div>

                <div>
                  <p className="text-slate-400 font-semibold uppercase text-[10px]">Medical Diagnosis</p>
                  <p className="font-bold text-rose-700">{selectedPatient.disease}</p>
                  <p className="text-slate-500">Dept: {selectedPatient.departmentNeeded}</p>
                </div>

                <div>
                  <p className="text-slate-400 font-semibold uppercase text-[10px]">Assigned Doctor</p>
                  <p className="font-bold text-slate-900">{selectedPatient.assignedDoctorName || 'Duty Doctor'}</p>
                  <p className="text-slate-500">Token: {selectedPatient.tokenNo}</p>
                </div>
              </div>

              {/* 24-Hour Stay Calculation Details Box */}
              <div className="bg-teal-50/60 p-4 rounded-xl border border-teal-200 space-y-2 text-xs text-teal-950">
                <div className="flex items-center justify-between font-bold">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-teal-700" /> Total Hospital Stay Duration:
                  </span>
                  <span className="font-mono text-sm bg-teal-200 px-2 py-0.5 rounded">
                    {stayStats.hours} Hours ({stayStats.days24hr} x 24-Hour Days)
                  </span>
                </div>
                <p className="text-[11px] text-teal-800">
                  * Billing is computed per 24-hour day cycle (Fractional hours round up to 24-hr block).
                </p>
              </div>

              {/* Itemized Charges Table */}
              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
                  Itemized Bill Breakdown
                </h4>

                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="pb-2 font-semibold">Service Description</th>
                      <th className="pb-2 font-semibold text-center">Rate / Cycle</th>
                      <th className="pb-2 font-semibold text-center">Qty / Days</th>
                      <th className="pb-2 font-semibold text-right">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-2.5 font-medium text-slate-800">Doctor OPD / IPD Consultation Fee</td>
                      <td className="py-2.5 text-center text-slate-500">₹{stayStats.docCost}</td>
                      <td className="py-2.5 text-center text-slate-500">1</td>
                      <td className="py-2.5 text-right font-bold text-slate-900">₹{stayStats.docCost}</td>
                    </tr>

                    <tr>
                      <td className="py-2.5 font-medium text-slate-800">
                        In-Patient Bed / Room Charge ({selectedPatient.bedNo || 'General Ward'})
                      </td>
                      <td className="py-2.5 text-center text-slate-500">₹{stayStats.bedRate} / 24hr</td>
                      <td className="py-2.5 text-center text-slate-500">{stayStats.days24hr} Days</td>
                      <td className="py-2.5 text-right font-bold text-slate-900">₹{stayStats.bedCost}</td>
                    </tr>

                    {extraMedicineCost > 0 && (
                      <tr>
                        <td className="py-2.5 font-medium text-slate-800">Pharmacy & Diagnostic Lab Charges</td>
                        <td className="py-2.5 text-center text-slate-500">-</td>
                        <td className="py-2.5 text-center text-slate-500">1</td>
                        <td className="py-2.5 text-right font-bold text-slate-900">₹{extraMedicineCost}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Total Summary Row */}
              <div className="pt-4 border-t-2 border-slate-900 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase">Payment Status</span>
                  <p className="text-sm font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Ready for Settlement
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-slate-500 uppercase">Total Payable Amount</span>
                  <p className="text-2xl font-black text-slate-900">₹{stayStats.total}</p>
                </div>
              </div>

              <div className="pt-4 flex justify-end no-print">
                <button
                  onClick={() => setShowInvoiceModal(true)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow transition cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> Click to Print Official Invoice
                </button>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
              <Receipt className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-slate-500 text-sm">Select a patient on the left to display their invoice.</p>
            </div>
          )}
        </div>

      </div>

      {/* Invoice Modal */}
      <InvoiceModal
        isOpen={showInvoiceModal}
        onClose={() => setShowInvoiceModal(false)}
        patient={selectedPatient}
        extraMedicineCost={extraMedicineCost}
      />

    </div>
  );

  function setSelectedDoctorOrPatient(id: string) {
    setSelectedPatientId(id);
  }
};
