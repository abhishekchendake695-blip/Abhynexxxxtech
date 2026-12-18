import "./styles/index.css";
import { StrictMode, Suspense, lazy, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppProviders, initialTheme } from "./contexts/AppContext";
import Layout from "./components/layout/Layout";
import { PageSkeleton } from "./components/ui";

document.documentElement.classList.toggle("dark", initialTheme() === "dark");

// Route-level code splitting
type M = typeof import("./pages/Marketing");
const mk = (n: keyof M) => lazy(() => import("./pages/Marketing").then((m) => ({ default: m[n] as ComponentType })));
const Home = mk("Home"), About = mk("About"), ServicesPage = mk("ServicesPage"), ServiceDetail = mk("ServiceDetail"), PortfolioPage = mk("PortfolioPage"),
  ProjectDetail = mk("ProjectDetail"), Pricing = mk("Pricing"), Contact = mk("Contact"), Faq = mk("Faq"), Privacy = mk("Privacy"), Terms = mk("Terms"), NotFound = mk("NotFound");
const Quote = lazy(() => import("./pages/Quote"));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <AppProviders>
        <Suspense fallback={<PageSkeleton />}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="services/:slug" element={<ServiceDetail />} />
              <Route path="portfolio" element={<PortfolioPage />} />
              <Route path="portfolio/:slug" element={<ProjectDetail />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="contact" element={<Contact />} />
              <Route path="faq" element={<Faq />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="terms" element={<Terms />} />
              <Route path="quote" element={<Quote />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </AppProviders>
    </BrowserRouter>
  </StrictMode>,
);
