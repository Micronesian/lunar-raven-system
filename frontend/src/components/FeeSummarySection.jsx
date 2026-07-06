import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Receipt,
  CreditCard,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Download,
  IndianRupee,
} from "lucide-react";

const cardTint = {
  lavender: "#e6e0f5",
  mint: "#d9f3e1",
  peach: "#ffe8d4",
  sky: "#dcecfa",
  yellow: "#fef7d6",
  rose: "#fde0ec",
};

function formatCurrency(amount) {
  if (amount == null) return "—";
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

function formatDate(dateString) {
  if (!dateString) return "—";
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return dateString;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }) {
  const normalized = String(status ?? "").trim().toLowerCase();
  const isPaid = normalized === "paid" || normalized === "cleared" || normalized === "complete";
  const isPending = normalized === "pending" || normalized === "due" || normalized === "overdue";

  if (isPaid) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#d9f3e1] px-2.5 py-1 text-xs font-semibold text-[#1aae39]">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Paid
      </span>
    );
  }
  if (isPending) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#fde0ec] px-2.5 py-1 text-xs font-semibold text-[#e03131]">
        <AlertCircle className="h-3.5 w-3.5" />
        Pending
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#f0eeec] px-2.5 py-1 text-xs font-semibold text-[#5d5b54]">
      <Clock className="h-3.5 w-3.5" />
      {status ?? "—"}
    </span>
  );
}

export default function FeeSummarySection({
  feeStructure,
  paymentHistory,
  pendingDues,
  status,
}) {
  const safeFeeStructure = feeStructure ?? [];
  const safePaymentHistory = paymentHistory ?? [];
  const safePendingDues = pendingDues ?? [];

  const totalFees = useMemo(() => {
    return safeFeeStructure.reduce((sum, item) => sum + (Number(item?.amount) || 0), 0);
  }, [safeFeeStructure]);

  const totalPaid = useMemo(() => {
    return safePaymentHistory.reduce((sum, item) => sum + (Number(item?.amount) || 0), 0);
  }, [safePaymentHistory]);

  const totalPending = useMemo(() => {
    return safePendingDues.reduce((sum, item) => sum + (Number(item?.amount) || 0), 0);
  }, [safePendingDues]);

  const overallStatus = String(status ?? "").trim().toLowerCase();
  const isAllPaid = overallStatus === "paid" || overallStatus === "cleared" || overallStatus === "complete";

  return (
    <section className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2
            className="text-[28px] font-semibold leading-[1.25] tracking-[-0.5px] text-[#1a1a1a]"
            style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
          >
            Fee Summary
          </h2>
          <p
            className="mt-1 text-base leading-[1.55] text-[#5d5b54]"
            style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
          >
            Overview of your fee structure, payments, and pending dues.
          </p>
        </div>
        <div className="hidden sm:block">
          <StatusBadge status={isAllPaid ? "Paid" : status ?? "Pending"} />
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          whileHover={{ y: -2, boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}
          className="rounded-[12px] border border-[#e5e3df] bg-white p-5 transition-shadow"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#e6e0f5]">
              <Receipt className="h-5 w-5 text-[#3a2a99]" />
            </div>
            <div>
              <p
                className="text-sm font-medium leading-[1.5] text-[#787671]"
                style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
              >
                Total Fees
              </p>
              <p
                className="mt-0.5 text-2xl font-semibold leading-[1.2] tracking-[-0.5px] text-[#1a1a1a]"
                style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
              >
                {formatCurrency(totalFees)}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          whileHover={{ y: -2, boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}
          className="rounded-[12px] border border-[#e5e3df] bg-white p-5 transition-shadow"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#d9f3e1]">
              <CreditCard className="h-5 w-5 text-[#1aae39]" />
            </div>
            <div>
              <p
                className="text-sm font-medium leading-[1.5] text-[#787671]"
                style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
              >
                Total Paid
              </p>
              <p
                className="mt-0.5 text-2xl font-semibold leading-[1.2] tracking-[-0.5px] text-[#1a1a1a]"
                style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
              >
                {formatCurrency(totalPaid)}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          whileHover={{ y: -2, boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}
          className="rounded-[12px] border border-[#e5e3df] bg-white p-5 transition-shadow"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#fde0ec]">
              <AlertCircle className="h-5 w-5 text-[#e03131]" />
            </div>
            <div>
              <p
                className="text-sm font-medium leading-[1.5] text-[#787671]"
                style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
              >
                Pending Dues
              </p>
              <p
                className="mt-0.5 text-2xl font-semibold leading-[1.2] tracking-[-0.5px] text-[#1a1a1a]"
                style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
              >
                {formatCurrency(totalPending)}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fee Structure */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.2 }}
        className="rounded-[12px] border border-[#e5e3df] bg-white p-5 sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3
            className="text-lg font-semibold leading-[1.4] text-[#1a1a1a]"
            style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
          >
            Fee Structure
          </h3>
          <span
            className="text-xs font-semibold uppercase tracking-[1px] text-[#bbb8b1]"
            style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
          >
            {safeFeeStructure.length} item{safeFeeStructure.length !== 1 ? "s" : ""}
          </span>
        </div>

        {safeFeeStructure.length === 0 ? (
          <p
            className="text-sm leading-[1.5] text-[#787671]"
            style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
          >
            No fee structure details available.
          </p>
        ) : (
          <div className="divide-y divide-[#e5e3df]">
            {safeFeeStructure.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-3">
                <div className="min-w-0">
                  <p
                    className="truncate text-sm font-medium leading-[1.5] text-[#37352f]"
                    style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                  >
                    {item?.name ?? item?.label ?? `Fee item ${idx + 1}`}
                  </p>
                  {item?.description ? (
                    <p
                      className="mt-0.5 truncate text-xs leading-[1.4] text-[#a4a097]"
                      style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                    >
                      {item.description}
                    </p>
                  ) : null}
                </div>
                <p
                  className="ml-4 shrink-0 text-sm font-semibold leading-[1.5] text-[#1a1a1a]"
                  style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                >
                  {formatCurrency(item?.amount)}
                </p>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Payment History */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.25 }}
        className="rounded-[12px] border border-[#e5e3df] bg-white p-5 sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3
            className="text-lg font-semibold leading-[1.4] text-[#1a1a1a]"
            style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
          >
            Payment History
          </h3>
          <span
            className="text-xs font-semibold uppercase tracking-[1px] text-[#bbb8b1]"
            style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
          >
            {safePaymentHistory.length} record{safePaymentHistory.length !== 1 ? "s" : ""}
          </span>
        </div>

        {safePaymentHistory.length === 0 ? (
          <p
            className="text-sm leading-[1.5] text-[#787671]"
            style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
          >
            No payments recorded yet.
          </p>
        ) : (
          <div className="space-y-3">
            {safePaymentHistory.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-[8px] border border-[#e5e3df] bg-[#fafaf9] px-4 py-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#d9f3e1]">
                    <IndianRupee className="h-4 w-4 text-[#1aae39]" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className="truncate text-sm font-medium leading-[1.5] text-[#37352f]"
                      style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                    >
                      {item?.description ?? item?.name ?? `Payment #${idx + 1}`}
                    </p>
                    <p
                      className="text-xs leading-[1.4] text-[#a4a097]"
                      style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                    >
                      {formatDate(item?.date ?? item?.paidOn)}
                    </p>
                  </div>
                </div>
                <div className="ml-4 flex shrink-0 items-center gap-3">
                  <p
                    className="text-sm font-semibold leading-[1.5] text-[#1a1a1a]"
                    style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                  >
                    {formatCurrency(item?.amount)}
                  </p>
                  {item?.receiptUrl ? (
                    <a
                      href={item.receiptUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-[6px] border border-[#e5e3df] bg-white px-2 py-1 text-xs font-medium text-[#37352f] transition-colors hover:bg-[#f6f5f4]"
                      style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Receipt</span>
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Pending Dues */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.3 }}
        className="rounded-[12px] border border-[#e5e3df] bg-white p-5 sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3
            className="text-lg font-semibold leading-[1.4] text-[#1a1a1a]"
            style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
          >
            Pending Dues
          </h3>
          <span
            className="text-xs font-semibold uppercase tracking-[1px] text-[#bbb8b1]"
            style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
          >
            {safePendingDues.length} item{safePendingDues.length !== 1 ? "s" : ""}
          </span>
        </div>

        {safePendingDues.length === 0 ? (
          <div className="flex items-center gap-2 rounded-[8px] bg-[#d9f3e1] px-4 py-3">
            <CheckCircle2 className="h-4 w-4 text-[#1aae39]" />
            <p
              className="text-sm font-medium leading-[1.5] text-[#1aae39]"
              style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
            >
              All dues cleared. Great job!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {safePendingDues.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-[8px] border border-[#e5e3df] bg-[#fafaf9] px-4 py-3"
              >
                <div className="min-w-0">
                  <p
                    className="truncate text-sm font-medium leading-[1.5] text-[#37352f]"
                    style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                  >
                    {item?.name ?? item?.label ?? `Due #${idx + 1}`}
                  </p>
                  {item?.dueDate ? (
                    <p
                      className="mt-0.5 text-xs leading-[1.4] text-[#a4a097]"
                      style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                    >
                      Due by {formatDate(item.dueDate)}
                    </p>
                  ) : null}
                </div>
                <div className="ml-4 flex shrink-0 items-center gap-3">
                  <p
                    className="text-sm font-semibold leading-[1.5] text-[#e03131]"
                    style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                  >
                    {formatCurrency(item?.amount)}
                  </p>
                  {item?.paymentLink ? (
                    <a
                      href={item.paymentLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-[6px] bg-[#5645d4] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#4534b3]"
                      style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                    >
                      Pay
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
