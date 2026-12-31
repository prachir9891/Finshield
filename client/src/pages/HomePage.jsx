import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { HeroSection } from "../components/sections/HeroSection";
import { AndroidSection } from "../components/sections/AndroidSection";
import { IPhoneSection } from "../components/sections/IPhoneSection";
import { TvSection } from "../components/sections/TvSection";
import { EvSection } from "../components/sections/EvSection";
import { DlcSection } from "../components/sections/DlcSection";
import { CloudSection } from "../components/sections/CloudSection";
import { PricingSection } from "../components/sections/PricingSection";
import { AboutAndServiceSection } from "../components/sections/AboutAndServiceSection";
import { ScrollReveal } from "../components/ScrollReveal";

const FALLBACK_PLANS = [
  {
    slug: "android-keys",
    name: "Android Keys",
    platform: "Android Smartphones",
    badge: "Most Popular",
    priceLabel: "₹149",
    unitLabel: "per key / pack of 100+",
    highlights: [
      "Instant QR & Zero-Touch enroll",
      "Block uninstall & factory reset",
      "SIM change alert & GPS location"
    ]
  },
  {
    slug: "iphone-keys",
    name: "iPhone Keys",
    platform: "Apple iOS / MDM",
    badge: "Supervised MDM",
    priceLabel: "₹299",
    unitLabel: "per key / pack of 50+",
    highlights: [
      "Custom lock-screen EMI message",
      "Block erase & profile removal",
      "Lost-mode device tracking"
    ]
  },
  {
    slug: "tv-ev-keys",
    name: "TV & EV Locker",
    platform: "Android TV & Electric Scooters",
    badge: "Multi-Asset",
    priceLabel: "₹249",
    unitLabel: "per key / pack of 50+",
    highlights: [
      "Full-screen TV overlay lock",
      "Park-safe EV motor immobilizer",
      "Scheduled EMI reminders"
    ]
  },
  {
    slug: "white-label",
    name: "White-Label Suite",
    platform: "Your Brand & Own Panel",
    badge: "Enterprise",
    priceLabel: "Custom",
    unitLabel: "unlimited keys & own domain",
    highlights: [
      "Your logo, app name & Play account",
      "Dealer & sub-dealer hierarchy",
      "NBFC / ERP REST API webhooks"
    ]
  }
];

export function HomePage({ onOpenContact }) {
  const [devices, setDevices] = useState({
    android: "paid",
    iphone: "before",
    tv: "reminder",
    ev: "parked",
    dlc: "01"
  });

  function updateDevice(id, status) {
    setDevices((current) => current[id] === status ? current : { ...current, [id]: status });
  }

  const [plans, setPlans] = useState(FALLBACK_PLANS);

  useEffect(() => {
    let active = true;
    api
      .getPlans()
      .then((res) => {
        if (active && res?.data?.length) setPlans(res.data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <main id="main">
      <HeroSection onOpenContact={onOpenContact} emiState={devices.android} onChange={updateDevice} />
      <ScrollReveal>
        <AndroidSection onOpenContact={onOpenContact} emiState={devices.android} onChange={updateDevice} />
      </ScrollReveal>
      <ScrollReveal>
        <IPhoneSection onOpenContact={onOpenContact} stageId={devices.iphone} onChange={updateDevice} />
      </ScrollReveal>
      <ScrollReveal>
        <TvSection onOpenContact={onOpenContact} tvState={devices.tv} onChange={updateDevice} />
      </ScrollReveal>
      <ScrollReveal>
        <EvSection onOpenContact={onOpenContact} rideState={devices.ev} onChange={updateDevice} />
      </ScrollReveal>
      <ScrollReveal>
        <DlcSection onOpenContact={onOpenContact} activeStep={devices.dlc} onChange={updateDevice} />
      </ScrollReveal>
      <ScrollReveal>
        <CloudSection onOpenContact={onOpenContact} devices={devices} onChange={updateDevice} />
      </ScrollReveal>
      <ScrollReveal>
        <PricingSection plans={plans} onOpenContact={onOpenContact} />
      </ScrollReveal>
      <ScrollReveal>
        <AboutAndServiceSection onOpenContact={onOpenContact} />
      </ScrollReveal>
    </main>
  );
}
