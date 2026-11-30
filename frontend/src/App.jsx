import { BrowserRouter, Route, Routes, Navigate, Outlet } from 'react-router-dom';

import Password from './pages/register';
import ProtectedPinRoute from './components/ProtectedPinRoute';
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import About from "./pages/About";

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1st page: 4-digit password screen */}
        <Route path="/" element={<Password />} />

        {/* Protected site pages with Header and Footer */}
        <Route element={<ProtectedPinRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
        </Route>

        {/* Redirect any unknown URL back to the password screen */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;