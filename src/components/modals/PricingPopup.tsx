"use client";

import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ServiceInquiryForm from "@/components/forms/ServiceInquiryForm";

type PricingPopupProps = {
  isOpen: boolean;
  onClose: () => void;
  tier: string;
  serviceTitle: string;
  benefits: string[];
};

export default function PricingPopup({
  isOpen,
  onClose,
  tier,
  serviceTitle,
  benefits,
}: PricingPopupProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-8 py-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-navy">
                  {tier} Package
                </h3>
                <p className="text-sm text-slate-500">{serviceTitle}</p>
              </div>
              <button
                onClick={onClose}
                className="rounded-full bg-slate-100 p-2 text-slate-400 transition hover:bg-slate-200 hover:text-navy"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto px-8 py-6">
              <div className="mb-8">
                <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-teal">
                  What's Included
                </h4>
                <ul className="grid gap-3 md:grid-cols-2">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm text-slate-600">
                      <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-slate-50 p-6">
                <h4 className="mb-4 text-center font-display text-xl font-bold text-navy">
                  Request a Custom Proposal
                </h4>
                <ServiceInquiryForm serviceName={`${serviceTitle} (${tier})`} />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
