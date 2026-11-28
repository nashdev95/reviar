"use client";

import Link from "next/link";
import PhoneCarousel from "./PhoneCarousel";
import GradText from "./GradText";
import { release } from "./FinalCta";

export default function Hero() {
  return (
    <section id="top" style={{ position: "relative", minHeight: "92vh", display: "flex", alignItems: "center", padding: "140px 0 70px", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1.2px, transparent 1.2px)", backgroundSize: "26px 26px", WebkitMaskImage: "radial-gradient(ellipse 80% 65% at 50% 15%, black 30%, transparent 85%)", maskImage: "radial-gradient(ellipse 80% 65% at 50% 15%, black 30%, transparent 85%)" }} />
      <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 40, alignItems: "center" }}>
          <div>
            <div className="eyebrow"><span className="dot" /> BUILT FOR PEOPLE WHO BUILD</div>
            <h1 style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)", lineHeight: 1.02, fontWeight: 700, marginBottom: 22 }}>Find your people.<br /><GradText>Build something real.</GradText></h1>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "var(--text-dim)", maxWidth: 530, marginBottom: 30 }}>Discover projects that fit your skills, or bring your project to Reviar to find collaborators. From the first application to the day-to-day work, your team has the tools to keep moving.</p>
            <div className="cta-row">
              <Link href={release} className="btn btn-primary"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M12 3v13m0 0l-4-4m4 4l4-4M5 21h14" /></svg>Get the Android beta</Link>
            </div>
            <div className="hero-audience-links"><Link href="#developers">Find a project <span aria-hidden>→</span></Link><Link href="#project-leads">Build a team <span aria-hidden>→</span></Link><Link href="#community">Join the community <span aria-hidden>→</span></Link></div>
            <p className="mono" style={{ fontSize: 12.5, color: "var(--text-faint)" }}>ANDROID OPEN BETA · FREE TO GET STARTED</p>
          </div>
          <PhoneCarousel />
        </div>
      </div>
    </section>
  );
}
