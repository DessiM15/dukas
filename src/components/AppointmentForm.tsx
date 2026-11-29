"use client";

import { useState } from "react";

export function AppointmentForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center text-center" role="status">
        <p className="display text-5xl italic">Thank you.</p>
        <p className="mt-5 max-w-xs text-mute">
          This is a concept site, so nothing was sent. On the live site the Salon would reply to confirm your visit.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-6"
    >
      <p className="label text-gold">Request a visit</p>
      <label className="block">
        <span className="sr-only">Full name</span>
        <input className="field" name="name" placeholder="Full name" autoComplete="name" required />
      </label>
      <label className="block">
        <span className="sr-only">Email address</span>
        <input className="field" type="email" name="email" placeholder="Email address" autoComplete="email" required />
      </label>
      <label className="block">
        <span className="sr-only">Telephone</span>
        <input className="field" type="tel" name="phone" placeholder="Telephone" autoComplete="tel" required />
      </label>
      <label className="block">
        <span className="label mb-1 block text-mute">Preferred day</span>
        <input className="field" type="date" name="date" />
      </label>
      <label className="block">
        <span className="sr-only">Message</span>
        <textarea className="field resize-none" name="message" rows={3} placeholder="What would you like to see?" />
      </label>
      <button type="submit" className="btn w-full">
        Request an appointment
      </button>
    </form>
  );
}
