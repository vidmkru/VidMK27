import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import RouteAnalytics from "@/lib/RouteAnalytics";
import VidmkCreators from "./pages/VidmkCreators";

// Главная (/) грузится сразу, остальные страницы — отдельными файлами по требованию.
const Home = lazy(() => import("./pages/Home"));
const Politics = lazy(() => import("./pages/Politics"));
const InvestZal = lazy(() => import("./pages/InvestZal"));
const Pitching = lazy(() => import("./pages/Pitching"));
const Regions = lazy(() => import("./pages/Regions"));
const Reset = lazy(() => import("./pages/Reset"));
const Community = lazy(() => import("./pages/Community"));
const X = lazy(() => import("./pages/X"));
const PageNotFound = lazy(() => import("./lib/PageNotFound"));

export default function App() {
  return (
    <Router>
      <RouteAnalytics />
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <Routes>
          <Route path="/" element={<VidmkCreators />} />
          <Route path="/creators" element={<VidmkCreators />} />
          <Route path="/biz" element={<Home />} />
          <Route path="/investzal" element={<InvestZal />} />
          <Route path="/pitching" element={<Pitching />} />
          <Route path="/regions" element={<Regions />} />
          <Route path="/politics" element={<Politics />} />
          <Route path="/reset" element={<Reset />} />
          <Route path="/community" element={<Community />} />
          <Route path="/x" element={<X />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Suspense>
      <Toaster />
    </Router>
  );
}
