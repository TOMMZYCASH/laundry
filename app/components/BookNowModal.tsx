"use client";

import { X } from "lucide-react";

interface BookNowModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookNowModal({
  isOpen,
  onClose,
}: BookNowModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-6 top-6"
        >
          <X size={24} />
        </button>

        <div className="p-8 md:p-10">
          <h2 className="text-3xl font-bold text-[#082567]">
            Schedule Pickup
          </h2>

          <p className="mt-2 text-gray-500">
            Book your laundry pickup in less than a minute.
          </p>

          <form className="mt-8 space-y-5">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border rounded-xl px-4 py-4"
            />

            <input
              type="tel"
              placeholder="+234 000 000 0000"
              className="w-full border rounded-xl px-4 py-4"
            />

            <select className="w-full border rounded-xl px-4 py-4">
              <option>Laundry & Wash</option>
              <option>Dry Cleaning</option>
              <option>Alterations</option>
              <option>Commercial Laundry</option>
            </select>

            <textarea
              rows={4}
              placeholder="Pickup Address"
              className="w-full border rounded-xl px-4 py-4"
            />

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-4 rounded-xl font-semibold"
            >
              Schedule Pickup
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}