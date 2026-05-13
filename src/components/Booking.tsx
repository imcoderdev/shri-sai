"use client";

import { motion } from "framer-motion";

const easing = [0.16, 1, 0.3, 1] as const;

export default function Booking() {
  return (
    <section id="contact" className="bg-[color:var(--bg)] py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: easing }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="font-label text-xs text-teal">Appointments</p>
          <h2 className="font-display mt-4 text-4xl text-[color:var(--text-primary)]">
            Book a Consultation
          </h2>
          <p className="mt-6 text-[color:var(--text-secondary)]">
            Visit Shri Sai Dental Clinic & Implant Center at Amrutdham, Nashik for a
            personalized consultation. Reach out directly or book a slot through the
            form.
          </p>
          <div className="mt-8 space-y-4 text-sm text-[color:var(--text-secondary)]">
            <p>
              <span className="font-semibold text-[color:var(--teal)]">Address:</span>
              {" "}Amrutdham, Nashik, Maharashtra
            </p>
            <p>
              <span className="font-semibold text-[color:var(--teal)]">Phone:</span>
              {" "}+91 90000 00000
            </p>
            <p>
              <span className="font-semibold text-[color:var(--teal)]">WhatsApp:</span>
              {" "}
              <a
                href="https://wa.me/919000000000"
                className="text-teal"
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
            </p>
            <p>
              <span className="font-semibold text-[color:var(--teal)]">Hours:</span>
              {" "}Mon-Sat 10am-9pm · Sun 10:30am-6pm
            </p>
            <p>
              <span className="font-semibold text-[color:var(--teal)]">Maps:</span>
              {" "}
              <a
                href="https://maps.app.goo.gl/xwayw5VTCK2Yymk68"
                className="text-teal"
                target="_blank"
                rel="noreferrer"
              >
                Google Maps
              </a>
            </p>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: easing }}
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-6 rounded-3xl border border-[color:var(--border)] bg-white p-8 shadow-[var(--shadow-card)]"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="font-label text-[10px] text-teal">Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="mt-2 w-full bg-transparent pb-2 text-sm text-[color:var(--text-primary)] outline-none border-b border-[color:var(--border)] focus:border-[color:var(--teal)]"
              />
            </div>
            <div>
              <label className="font-label text-[10px] text-teal">Phone</label>
              <input
                type="tel"
                placeholder="+91"
                className="mt-2 w-full bg-transparent pb-2 text-sm text-[color:var(--text-primary)] outline-none border-b border-[color:var(--border)] focus:border-[color:var(--teal)]"
              />
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="font-label text-[10px] text-teal">Date</label>
              <input
                type="date"
                className="mt-2 w-full bg-transparent pb-2 text-sm text-[color:var(--text-primary)] outline-none border-b border-[color:var(--border)] focus:border-[color:var(--teal)]"
              />
            </div>
            <div>
              <label className="font-label text-[10px] text-teal">Time Slot</label>
              <select className="mt-2 w-full bg-transparent pb-2 text-sm text-[color:var(--text-primary)] outline-none border-b border-[color:var(--border)] focus:border-[color:var(--teal)]">
                <option className="bg-white" value="morning">
                  10:00 AM - 1:00 PM
                </option>
                <option className="bg-white" value="afternoon">
                  1:00 PM - 5:00 PM
                </option>
                <option className="bg-white" value="evening">
                  5:00 PM - 9:00 PM
                </option>
              </select>
            </div>
          </div>
          <div>
            <label className="font-label text-[10px] text-teal">Treatment</label>
            <select className="mt-2 w-full bg-transparent pb-2 text-sm text-[color:var(--text-primary)] outline-none border-b border-[color:var(--border)] focus:border-[color:var(--teal)]">
              <option className="bg-white" value="implants">
                Dental Implants
              </option>
              <option className="bg-white" value="root-canal">
                Root Canal Treatment
              </option>
              <option className="bg-white" value="smile-design">
                Smile Designing
              </option>
              <option className="bg-white" value="whitening">
                Teeth Whitening
              </option>
              <option className="bg-white" value="ortho">
                Braces & Aligners
              </option>
            </select>
          </div>
          <div>
            <label className="font-label text-[10px] text-teal">Message</label>
            <textarea
              rows={4}
              placeholder="Tell us about your concern"
              className="mt-2 w-full resize-none bg-transparent pb-2 text-sm text-[color:var(--text-primary)] outline-none border-b border-[color:var(--border)] focus:border-[color:var(--teal)]"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-[color:var(--teal)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[color:var(--teal-dark)]"
          >
            Submit Request
          </button>
        </motion.form>
      </div>
    </section>
  );
}
