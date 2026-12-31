export const seedPlans = [
  {
    slug: "android-keys",
    name: "Android Keys",
    platform: "Android Smartphones",
    badge: "Most Popular",
    priceLabel: "₹149",
    unitLabel: "per key / pack of 100+",
    minKeys: 100,
    highlights: [
      "Instant QR & Zero-Touch enroll",
      "Block uninstall & factory reset",
      "SIM change alert & GPS location"
    ],
    accent: "cyan",
    order: 1
  },
  {
    slug: "iphone-keys",
    name: "iPhone Keys",
    platform: "Apple iOS / MDM",
    badge: "Supervised MDM",
    priceLabel: "₹299",
    unitLabel: "per key / pack of 50+",
    minKeys: 50,
    highlights: [
      "Custom lock-screen EMI message",
      "Block erase & profile removal",
      "Lost-mode device tracking"
    ],
    accent: "royal",
    order: 2
  },
  {
    slug: "tv-ev-keys",
    name: "TV & EV Locker",
    platform: "Android TV & Electric Scooters",
    badge: "Multi-Asset",
    priceLabel: "₹249",
    unitLabel: "per key / pack of 50+",
    minKeys: 50,
    highlights: [
      "Full-screen TV overlay lock",
      "Park-safe EV motor immobilizer",
      "Scheduled EMI reminders"
    ],
    accent: "amber",
    order: 3
  },
  {
    slug: "white-label",
    name: "White-Label Suite",
    platform: "Your Brand & Own Panel",
    badge: "Enterprise",
    priceLabel: "Custom",
    unitLabel: "unlimited keys & own domain",
    minKeys: 500,
    highlights: [
      "Your logo, app name & Play account",
      "Dealer & sub-dealer hierarchy",
      "NBFC / ERP REST API webhooks"
    ],
    accent: "ice",
    order: 4
  }
];

export const seedFaqs = [
  {
    question: "What is an EMI locker app?",
    answer:
      "It lets mobile shops, distributors, and finance teams send payment reminders, lock a financed device if payment stops, and unlock it instantly once the EMI is paid.",
    order: 1
  },
  {
    question: "Which devices does FinShield support?",
    answer:
      "Android phones, iPhones, Android TVs, and electric scooters — plus Google DLC keys for supported Android models.",
    order: 2
  },
  {
    question: "What happens if a customer misses an EMI?",
    answer:
      "First, scheduled reminders appear on screen. If payment remains overdue, your team can lock the device with a clear pay-now screen while keeping emergency calls accessible.",
    order: 3
  },
  {
    question: "How is the device unlocked after payment?",
    answer:
      "Mark the EMI paid in your panel or auto-sync via payment gateway, and the device unlocks within seconds. After the final EMI, release all controls permanently.",
    order: 4
  },
  {
    question: "Can I get the app with my own brand name and logo?",
    answer:
      "Yes. Our White-Label Suite builds the customer app and your dealer control panel under your brand name, logo, and domain.",
    order: 5
  },
  {
    question: "What is the difference between Android keys and Google DLC keys?",
    answer:
      "Android keys work across any Android handset via 30-second QR enrollment. Google DLC keys integrate directly with Google Device Lock Controller on certified partner models.",
    order: 6
  }
];

export const seedPosts = [
  {
    slug: "how-emi-device-locking-reduces-defaults",
    tag: "Operations",
    title: "How Visual EMI Reminders Cut Overdue Cycles by 68%",
    summary:
      "Automated pre-due banners prompt timely UPI settlement days before a lock is ever required.",
    readTime: "3 min read",
    image: "/images/blog/emi-reminders.jpg",
    steps: [
      { label: "01 · EMI Reminder", detail: "T-3 day alert banner appears on phone" },
      { label: "02 · Secure Pay", detail: "Overdue screen shows 1-tap UPI Pay Now" },
      { label: "03 · Unlocked", detail: "Device unlocks automatically within seconds" }
    ],
    points: [
      "Send gentle T-3 day on-screen notices automatically.",
      "Escalate to full-screen pay-now prompt only when overdue.",
      "Keep emergency SOS and incoming support calls active."
    ]
  },
  {
    slug: "google-dlc-vs-enterprise-android-keys",
    tag: "Platform",
    title: "Google DLC vs Custom Android Keys: Which Fits Your Fleet?",
    summary:
      "Choose Google Device Lock Controller for certified OEMs or universal Android keys for every brand in your showroom.",
    readTime: "4 min read",
    image: "/images/blog/dlc-vs-android.jpg",
    steps: [
      { label: "01 · Google DLC", detail: "IMEI binds via cloud controller at setup" },
      { label: "02 · Android QR", detail: "30-second QR scan works across all brands" },
      { label: "03 · Final Release", detail: "1-click permanent unlock after last EMI" }
    ],
    points: [
      "Google DLC binds directly to IMEI during factory setup.",
      "Standard Android keys work across all OEMs via QR setup.",
      "Both release cleanly with one click on the final EMI."
    ]
  },
  {
    slug: "ev-scooter-park-safe-immobilization",
    tag: "EV Mobility",
    title: "Park-Safe EV Immobilization Without Affecting Live Rides",
    summary:
      "Telematics locks wait until speed is 0 km/h and ignition is off before disabling the next start.",
    readTime: "3 min read",
    image: "/images/blog/ev-park-safe.jpg",
    steps: [
      { label: "01 · Moving Ride", detail: "Stays unlocked & safe while scooter runs" },
      { label: "02 · Parked 0 km/h", detail: "Blocks next ignition start if EMI is overdue" },
      { label: "03 · GPS & Unlock", detail: "Live location ping + instant pay unlock" }
    ],
    points: [
      "Never interrupts a moving electric two-wheeler.",
      "Blocks next ignition start until overdue EMI clears.",
      "Streams live GPS coordinates and battery telemetry."
    ]
  }
];
