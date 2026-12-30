import { lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import LeadForm from "./components/LeadForm";
import ProtectedRoute from "./routes/ProtectedRoute";
import Home from "./pages/Home";
import { STATIC_PATHS } from "./config/site";
import SupportWidget from "./components/SupportWidget";

const L = Object.fromEntries(["Courses","Faculty","About","Accreditation","Contact","Apply","FaqPage","Legal","Detail","Login","Signup","Dashboard","Sitemap","NotFound","Blog","BlogDetail","Checkout"]
  .map((n) => [n, lazy(() => import(`./pages/${n}.jsx`))]));

const CourseRedirect = () => { const { slug } = useParams(); return <Navigate to={`/courses/${slug}`} replace />; };
const OldCourse = () => { const { slug } = useParams(); return <Navigate to={`/courses/${slug}`} replace />; };

const COURSE_TYPES = [
  ["/courses/fellowship", "Fellowship"],
  ["/courses/pg-diploma", "Pg Diploma"],
  ["/courses/certificate", "Certificate"],
];

export default function App() {
  const { pathname } = useLocation();
  const isTypePage = COURSE_TYPES.some(([path]) => path === pathname.toLowerCase());
  const showLead = STATIC_PATHS.includes(isTypePage ? "/courses" : pathname);

  return (<>
    <ScrollToTop /><Navbar />
    <main><Suspense fallback={<div className="wrap sec"><div className="card skel tall" /></div>}><Routes>
      <Route path="/" element={<Home />} />

      <Route path="/courses" element={<L.Courses />} />
      {COURSE_TYPES.map(([path, type]) => (
        <Route key={path} path={path} element={<L.Courses type={type} />} />
      ))}
      <Route path="/courses/:slug" element={<L.Detail />} />
      <Route path="/programs/:slug" element={<CourseRedirect />} />

      <Route path="/faculty" element={<L.Faculty />} /><Route path="/about" element={<L.About />} />
      <Route path="/accreditation" element={<L.Accreditation />} /><Route path="/contact" element={<L.Contact />} />
      <Route path="/apply" element={<L.Apply />} /><Route path="/faq" element={<L.FaqPage />} />
      <Route path="/privacy" element={<L.Legal k="privacy" />} /><Route path="/terms" element={<L.Legal k="terms" />} />
      <Route path="/refund" element={<L.Legal k="refund" />} />
      <Route path="/sitemap" element={<L.Sitemap />} />

      <Route path="/checkout" element={<L.Checkout />} />

      <Route path="/blog" element={<L.Blog />} />
      <Route path="/blog/:slug" element={<L.BlogDetail />} />

      <Route path="/login" element={<L.Login />} /><Route path="/signup" element={<L.Signup />} />
      <Route path="/dashboard" element={<ProtectedRoute><L.Dashboard /></ProtectedRoute>} />
      <Route path="/:slug" element={<OldCourse />} /><Route path="*" element={<L.NotFound />} />
    </Routes></Suspense></main>
    {showLead && <section className="leadband"><div className="wrap lb">
      <div><h2>Talk to an admissions counsellor</h2><p>Share your details and we'll send the curriculum, fees and next batch dates on WhatsApp.</p></div>
      <LeadForm title="Request a call back" /></div></section>}
    <Footer />

    <SupportWidget />
  </>);
}