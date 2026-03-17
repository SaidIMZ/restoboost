"use client";

import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";

function GoogleIcon() {
  return (
    <div className="flex items-center gap-1.5">
      <svg className="w-5 h-5" viewBox="0 0 24 24">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
      <span className="font-heading font-bold text-sm">Google</span>
    </div>
  );
}

function UberEatsIcon() {
  return (
    <div className="font-heading font-bold text-base tracking-tight">
      Uber <span className="text-[#06C167]">Eats</span>
    </div>
  );
}

function DeliverooIcon() {
  return (
    <div className="font-heading font-bold text-base tracking-tight flex items-center gap-1.5">
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.5 11.3c-.1-.2-.3-.4-.6-.4h-1.8l-.6-1.7c-.1-.2-.3-.4-.6-.4h-4c-.3 0-.5.2-.6.4l-.6 1.7H7.1c-.3 0-.5.2-.6.4L5.3 15c-.1.2 0 .5.2.6l4.9 2.8c.1.1.2.1.4.1h2.5c.1 0 .3 0 .4-.1l4.9-2.8c.2-.1.3-.4.2-.6l-1.3-3.7zM12 15.3a1.8 1.8 0 110-3.6 1.8 1.8 0 010 3.6z"/>
      </svg>
      deliveroo
    </div>
  );
}

function TheForkIcon() {
  return (
    <div className="font-heading font-bold text-base tracking-tight flex items-center gap-1.5">
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14.5 2c0 3.5-1.5 6-3 7v13h-1V9c-1.5-1-3-3.5-3-7h1c0 3 1.3 5.2 2.5 6V2h1v6c1.2-.8 2.5-3 2.5-6h1z"/>
      </svg>
      TheFork
    </div>
  );
}

function GoogleMapsIcon() {
  return (
    <div className="font-heading font-bold text-base tracking-tight flex items-center gap-1.5">
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/>
      </svg>
      Maps
    </div>
  );
}

function InstagramIcon() {
  return (
    <div className="font-heading font-bold text-base tracking-tight flex items-center gap-1.5">
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
      Instagram
    </div>
  );
}

const logos = [
  { key: "google", component: <GoogleIcon /> },
  { key: "ubereats", component: <UberEatsIcon /> },
  { key: "deliveroo", component: <DeliverooIcon /> },
  { key: "thefork", component: <TheForkIcon /> },
  { key: "googlemaps", component: <GoogleMapsIcon /> },
  { key: "instagram", component: <InstagramIcon /> },
];

export default function LogoBar() {
  return (
    <section className="py-12 bg-white">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="section-container"
      >
        <p className="text-center text-xs text-deck-gray-500 font-medium mb-8 uppercase tracking-[0.2em]">
          Compatible avec vos outils
        </p>
        <div className="overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
          <div className="flex animate-marquee gap-16 w-max">
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={`${logo.key}-${i}`}
                className="flex items-center justify-center min-w-[140px] h-10 text-deck-gray-500 grayscale opacity-60 hover:opacity-90 hover:grayscale-0 transition-all duration-300 select-none"
              >
                {logo.component}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
