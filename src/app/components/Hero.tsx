"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";
import { NavButton } from "./NavButton";

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-cyan-50 to-blue-50 py-20 lg:py-5">
      {/* Background Blur */}
      <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-300/30 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col-reverse items-center gap-14 lg:flex-row">
          {/* Left Content */}
          <div className="flex-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-teal/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-teal">
              <span className="h-2 w-2 rounded-full bg-brand-teal animate-pulse" />
              NEET UG Result 2026 Declared
            </div>

            {/* Small Heading */}
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-brand-teal">
              Your Trusted NEET Counselling Partner
            </p>

            {/* Main Heading */}
            <h1 className="mt-5 font-serif text-5xl font-bold leading-tight text-brand-navy md:text-6xl lg:text-5xl">
              Secure Your{" "}
              <span className="text-brand-teal">Dream Medical College</span>
              <br />
              with Expert
              <br />
              NEET Counselling
            </h1>

            {/* Description */}
            <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">
              Make informed decisions with personalized guidance, college
              prediction, choice filling assistance, document verification, and
              complete admission support from experienced counsellors.
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-wrap gap-4">
              <NavButton
                variant="primary"
                onClick={() => setOpen(!open)}
                className="group"
              >
                Book Free Counselling
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </NavButton>

              <NavButton
                variant="secondary"
                onClick={() => setOpen(!open)}
              >
                Explore Services
              </NavButton>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t pt-8">
              <div>
                <h3 className="text-3xl font-bold text-brand-navy">2500+</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Students Guided
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-brand-navy">98%</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Admission Success
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-brand-navy">4.9★</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Student Rating
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="mt-8 flex flex-wrap gap-4">
              {[
                "AIQ & State Counselling",
                "Choice Filling",
                "College Predictor",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-slate-200"
                >
                  <CheckCircle className="h-4 w-4 text-brand-teal" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex flex-1 justify-center">
            {/* Glow */}
            <div className="absolute h-[500px] w-[500px] rounded-full bg-cyan-200/40 blur-3xl" />

            {/* Main Image */}
            <Image
              src="/girlImages.webp"
              alt="NEET Student"
              width={550}
              height={550}
              priority
              className="relative z-10 drop-shadow-2xl"
            />

            {/* Floating Card */}
            <div className="absolute left-0 top-10 rounded-2xl bg-white p-4 shadow-xl">
              <p className="font-bold text-brand-navy">🎯 AIR 512</p>
              <p className="text-sm text-muted-foreground">
                Successfully Admitted
              </p>
            </div>

            {/* Floating Card */}
            <div className="absolute right-0 top-0 rounded-2xl bg-white p-4 shadow-xl">
              <p className="font-bold text-brand-teal">98% Success</p>
              <p className="text-sm text-muted-foreground">
                Admission Rate
              </p>
            </div>

            {/* Floating Card */}
            <div className="absolute bottom-10 left-10 rounded-2xl bg-white p-4 shadow-xl">
              <p className="font-bold text-brand-navy">⭐ 4.9 Rating</p>
              <p className="text-sm text-muted-foreground">
                2500+ Happy Students
              </p>
            </div>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="mt-20 rounded-3xl border border-slate-200 bg-white/70 p-8 backdrop-blur">
          <div className="grid gap-8 text-center md:grid-cols-4">
            <div>
              <h4 className="text-2xl font-bold text-brand-navy">100+</h4>
              <p className="text-muted-foreground">Medical Colleges</p>
            </div>

            <div>
              <h4 className="text-2xl font-bold text-brand-navy">AIQ</h4>
              <p className="text-muted-foreground">
                All India Quota Guidance
              </p>
            </div>

            <div>
              <h4 className="text-2xl font-bold text-brand-navy">
                State Quota
              </h4>
              <p className="text-muted-foreground">
                Complete Counselling Support
              </p>
            </div>

            <div>
              <h4 className="text-2xl font-bold text-brand-navy">24×7</h4>
              <p className="text-muted-foreground">
                Expert Assistance
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}