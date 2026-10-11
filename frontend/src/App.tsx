import { Navigate, Route, Routes } from "react-router-dom";
import { SiteLayout } from "@/components/layout/SiteLayout";
import Home from "@/pages/Home";
import Tyres from "@/pages/Tyres";
import Services from "@/pages/Services";
import About from "@/pages/About";
import ReviewsPage from "@/pages/ReviewsPage";
import Contact from "@/pages/Contact";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import WpGuide from "@/pages/WpGuide";

// One <Route> per page in src/pages; SiteLayout supplies chrome on every route.
export default function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tyres" element={<Tyres />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/wp-guide" element={<WpGuide />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SiteLayout>
  );
}
