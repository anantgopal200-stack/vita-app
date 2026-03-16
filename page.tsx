"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function VitaApplicationForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    phone_number: "",
    company_role: "",
    referred_by: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log("Submitting member to /api/members with data:", formData);

      const response = await fetch("/api/members", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const responseBody = await response.json().catch(() => null);

      console.log("Response from /api/members:", {
        status: response.status,
        ok: response.ok,
        body: responseBody,
      });

      if (!response.ok) {
        console.error("Error inserting member:", responseBody);
        // eslint-disable-next-line no-alert
        alert("Something went wrong. Please check the console for details.");
        setLoading(false);
        return;
      }

      setLoading(false);
      router.push("/waitlist");
    } catch (err) {
      console.error("Network or unexpected error on submit:", err);
      // eslint-disable-next-line no-alert
      alert("Unexpected error. Please check the console for details.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F1E8] flex flex-col items-center justify-center p-6 text-[#2B2B2B]">
      <div className="max-w-md w-full space-y-8 text-center">
        <h1 className="text-6xl font-serif tracking-tighter mb-2">VITA</h1>
        <p className="text-sm tracking-[0.2em] uppercase mb-12 text-gray-500">
          Get Out. Get Active. Meet People.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          <div>
            <label className="block text-xs uppercase tracking-widest mb-2 font-medium">
              Full Name
            </label>
            <input
              required
              type="text"
              placeholder="Govind Gopal"
              className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#2F3A2F] transition-colors"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData({ ...formData, full_name: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest mb-2 font-medium">
              Phone Number
            </label>
            <input
              required
              type="tel"
              placeholder="+91..."
              className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#2F3A2F] transition-colors"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData({ ...formData, phone_number: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest mb-2 font-medium">
              Company &amp; Role
            </label>
            <input
              required
              type="text"
              placeholder="Founder at VITA"
              className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#2F3A2F] transition-colors"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData({ ...formData, company_role: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest mb-2 font-medium">
              Who referred you?
            </label>
            <input
              required
              type="text"
              placeholder="Name of member"
              className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#2F3A2F] transition-colors"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData({ ...formData, referred_by: e.target.value })
              }
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-10 bg-[#2F3A2F] text-white py-4 uppercase tracking-[0.3em] text-xs hover:bg-black transition-all disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Apply for Membership"}
          </button>
        </form>

        <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-12">
          Invitation Required — Bangalore Chapter
        </p>
      </div>
    </div>
  );
}
