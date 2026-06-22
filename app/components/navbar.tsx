"use client";

import Link from "next/link";
import { useState } from "react";
import BookNowModal from "./BookNowModal";

export default function Navbar() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <header className="sticky top-0 bg-white z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-900">
            <Link href="/">Tommzycash</Link>
          </h1>

          <nav className="hidden md:flex gap-10 text-gray-700">
            <Link href="/services">Services</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          <button
            onClick={() => setOpenModal(true)}
            className="bg-blue-900 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
          >
            Book Now
          </button>
        </div>
      </header>

      <BookNowModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </>
  );
}