import { useState } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";

const feeHistory = [
  { id: "RCP-2024-001", desc: "Tuition Fee - Semester 5", amount: 25000, paid: 25000, date: "Aug 10, 2024", status: "paid", mode: "Online" },
  { id: "RCP-2024-002", desc: "Examination Fee - Semester 5", amount: 2500, paid: 2500, date: "Sep 5, 2024", status: "paid", mode: "Cash" },
  { id: "RCP-2024-003", desc: "Library Fee - Annual", amount: 1500, paid: 1500, date: "Sep 5, 2024", status: "paid", mode: "Online" },
  { id: "RCP-2024-004", desc: "Tuition Fee - Semester 6", amount: 25000, paid: 12500, date: "Dec 1, 2024", status: "partial", mode: "Online" },
  { id: "RCP-2024-005", desc: "Sports & Activity Fee", amount: 2000, paid: 0, date: "—", status: "unpaid", mode: "—" },
];

const feeStructure = [
  { category: "Tuition Fee (Per Semester)", amount: "₹25,000" },
  { category: "Examination Fee (Per Semester)", amount: "₹2,500" },
  { category: "Library Fee (Annual)", amount: "₹1,500" },
  { category: "Sports & Activity Fee (Annual)", amount: "₹2,000" },
  { category: "Development Fee (Annual)", amount: "₹3,000" },
];

const statusBadge = {
  paid: "bg-green-100 text-green-700",
  partial: "bg-yellow-100 text-yellow-700",
  unpaid: "bg-red-100 text-red-700",
};

export default function FeesPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showPayModal, setShowPayModal] = useState(false);
  const [paySuccess, setPaySuccess] = useState(false);

  const totalDue = feeHistory.filter(f => f.status !== "paid").reduce((acc, f) => acc + (f.amount - f.paid), 0);
  const totalPaid = feeHistory.reduce((acc, f) => acc + f.paid, 0);

  const handlePay = () => {
    setTimeout(() => {
      setPaySuccess(true);
      setTimeout(() => {
        setShowPayModal(false);
        setPaySuccess(false);
      }, 2000);
    }, 1200);
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Fee Management</h2>
        <p className="text-gray-500 text-sm mt-1">Track your fee payments, dues and download receipts.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { icon: "CheckCircle", label: "Total Paid", value: `₹${totalPaid.toLocaleString()}`, color: "text-green-600", bg: "bg-green-50" },
          { icon: "AlertCircle", label: "Amount Due", value: `₹${totalDue.toLocaleString()}`, color: "text-red-600", bg: "bg-red-50" },
          { icon: "Calendar", label: "Due Date", value: "Dec 20, 2024", color: "text-orange-600", bg: "bg-orange-50" },
        ].map((c, i) => {
          const Icon = Icons?.[c.icon] || Icons.HelpCircle;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4"
            >
              <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center`}>
                <Icon className={`w-6 h-6 ${c.color}`} />
              </div>
              <div>
                <p className="text-xl font-bold text-gray-900">{c.value}</p>
                <p className="text-sm text-gray-500">{c.label}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Pay Now Banner */}
      {totalDue > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Icons.AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-red-800">Pending dues: ₹{totalDue.toLocaleString()}</p>
              <p className="text-xs text-red-600">Please clear your dues before December 20, 2024 to avoid late fees.</p>
            </div>
          </div>
          <button
            onClick={() => setShowPayModal(true)}
            className="bg-red-600 text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-red-700 transition-colors shrink-0"
          >
            Pay Now
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit mb-5">
        {["overview", "history", "structure"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors capitalize
              ${activeTab === tab ? "bg-white text-blue-700 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
          >
            {tab === "overview" ? "Overview" : tab === "history" ? "Payment History" : "Fee Structure"}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Fee Summary — Academic Year 2024–25</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-5 py-3 text-gray-600 font-medium">Description</th>
                  <th className="text-right px-5 py-3 text-gray-600 font-medium">Total</th>
                  <th className="text-right px-5 py-3 text-gray-600 font-medium">Paid</th>
                  <th className="text-right px-5 py-3 text-gray-600 font-medium">Balance</th>
                  <th className="text-center px-5 py-3 text-gray-600 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {feeHistory.map((f, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-5 py-4 text-gray-800">{f.desc}</td>
                    <td className="px-5 py-4 text-right text-gray-700">₹{f.amount.toLocaleString()}</td>
                    <td className="px-5 py-4 text-right text-green-600 font-medium">₹{f.paid.toLocaleString()}</td>
                    <td className="px-5 py-4 text-right text-red-600 font-medium">₹{(f.amount - f.paid).toLocaleString()}</td>
                    <td className="px-5 py-4 text-center">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${statusBadge[f.status]}`}>
                        {f.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "history" && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Transaction History</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {feeHistory.filter(f => f.status !== "unpaid").map((f, i) => (
              <div key={i} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${f.status === "paid" ? "bg-green-100" : "bg-yellow-100"}`}>
                    <Icons.Receipt className={`w-4 h-4 ${f.status === "paid" ? "text-green-600" : "text-yellow-600"}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{f.desc}</p>
                    <p className="text-xs text-gray-500">Receipt: {f.id} · {f.date} · {f.mode}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:text-right">
                  <div>
                    <p className="text-sm font-bold text-gray-900">₹{f.paid.toLocaleString()}</p>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusBadge[f.status]}`}>{f.status}</span>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 transition-colors" title="Download Receipt">
                    <Icons.Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "structure" && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Fee Structure — BBA Program 2024–25</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {feeStructure.map((f, i) => (
              <div key={i} className="px-5 py-4 flex items-center justify-between">
                <p className="text-sm text-gray-700">{f.category}</p>
                <p className="text-sm font-semibold text-gray-900">{f.amount}</p>
              </div>
            ))}
            <div className="px-5 py-4 flex items-center justify-between bg-blue-50">
              <p className="text-sm font-bold text-blue-900">Total Annual Fee</p>
              <p className="text-sm font-bold text-blue-900">₹59,000</p>
            </div>
          </div>
        </div>
      )}

      {/* Pay Modal */}
      {showPayModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
          >
            {paySuccess ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icons.CheckCircle className="w-9 h-9 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Payment Successful!</h3>
                <p className="text-gray-500 text-sm mt-1">Your payment has been recorded.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-bold text-gray-900">Pay Fees</h3>
                  <button onClick={() => setShowPayModal(false)}>
                    <Icons.X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 mb-5">
                  <p className="text-sm text-gray-600 mb-1">Amount Due</p>
                  <p className="text-2xl font-bold text-gray-900">₹{totalDue.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-1">Due Date: December 20, 2024</p>
                </div>
                <div className="space-y-3 mb-5">
                  <p className="text-sm font-medium text-gray-700">Select Payment Method</p>
                  {["Online Banking / UPI", "Credit / Debit Card", "Net Banking"].map((m, i) => (
                    <label key={i} className="flex items-center gap-3 border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-blue-300 transition-colors">
                      <input type="radio" name="payment" defaultChecked={i === 0} className="accent-blue-700" />
                      <span className="text-sm text-gray-700">{m}</span>
                    </label>
                  ))}
                </div>
                <button
                  onClick={handlePay}
                  className="w-full bg-blue-700 text-white font-semibold py-3 rounded-lg hover:bg-blue-800 transition-colors"
                >
                  Confirm Payment — ₹{totalDue.toLocaleString()}
                </button>
              </>
            )}
          </motion.div>
        </div>
      )}
    </DashboardLayout>
  );
}
