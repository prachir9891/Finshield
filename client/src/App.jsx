import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { api } from "./lib/api";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ContactModal } from "./components/ContactModal";
import { ScrollToTopButton } from "./components/ScrollToTopButton";
import { FaqSection } from "./components/sections/FaqSection";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { BlogPage } from "./pages/BlogPage";
import { ContactPage } from "./pages/ContactPage";
import { LegalPage } from "./pages/LegalPage";

const FALLBACK_FAQS = [
  {
    question: "What is an EMI locker app?",
    answer:
      "It lets mobile shops, distributors, and finance teams send payment reminders, lock a financed device if payment stops, and unlock it instantly once the EMI is paid."
  },
  {
    question: "Which devices does FinShield support?",
    answer:
      "Android phones, iPhones, Android TVs, and electric scooters — plus Google DLC keys for supported Android models."
  },
  {
    question: "What happens if a customer misses an EMI?",
    answer:
      "First, scheduled reminders appear on screen. If payment remains overdue, your team can lock the device with a clear pay-now screen while keeping emergency calls accessible."
  },
  {
    question: "How is the device unlocked after payment?",
    answer:
      "Mark the EMI paid in your panel or auto-sync via payment gateway, and the device unlocks within seconds. After the final EMI, release all controls permanently."
  },
  {
    question: "Can I get the app with my own brand name and logo?",
    answer:
      "Yes. Our White-Label Suite builds the customer app and your dealer control panel under your brand name, logo, and domain."
  },
  {
    question: "What is the difference between Android keys and Google DLC keys?",
    answer:
      "Android keys work across any Android handset via 30-second QR enrollment. Google DLC keys integrate directly with Google Device Lock Controller on certified partner models."
  }
];

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [contactState, setContactState] = useState({ open: false, product: "Android Keys" });
  const [faqs, setFaqs] = useState(FALLBACK_FAQS);

  useEffect(() => {
    let active = true;
    api
      .getFaqs()
      .then((res) => {
        if (active && res?.data?.length) setFaqs(res.data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const openContact = (product = "Android Keys") => {
    setContactState({ open: true, product });
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header onOpenContact={openContact} />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenContact={openContact} />} />
            <Route path="/about" element={<AboutPage onOpenContact={openContact} />} />
            <Route
              path="/services/:slug"
              element={<ServiceDetailPage onOpenContact={openContact} />}
            />
            <Route path="/blog" element={<BlogPage onOpenContact={openContact} />} />
            <Route path="/blog/:slug" element={<BlogPage onOpenContact={openContact} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="/disclaimer" element={<LegalPage type="disclaimer" />} />
            <Route path="*" element={<HomePage onOpenContact={openContact} />} />
          </Routes>
        </div>
        <FaqSection faqs={faqs} onOpenContact={openContact} />
        <Footer onOpenContact={openContact} />
        <ScrollToTopButton />
        <ContactModal
          open={contactState.open}
          defaultProduct={contactState.product}
          onClose={() => setContactState((s) => ({ ...s, open: false }))}
        />
      </div>
    </BrowserRouter>
  );
}
