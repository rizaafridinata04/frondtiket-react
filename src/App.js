import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";

import HomePage from "./pages/homepage";
import LoginPage from "./pages/loginpage";
import RegisterPage from "./pages/registerpage";
import EventDetailPage from "./pages/eventdetailpage";
import CheckoutPage from "./pages/checkoutpage";
import PaymentVAPage from "./pages/PaymentVAPage";
import NotaPage from "./pages/notapage";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/event/:id" element={<EventDetailPage />} />
        <Route path="/checkout/:id" element={<CheckoutPage />} />
        <Route path="/payment/:id" element={<PaymentVAPage />} />
        <Route path="/nota" element={<NotaPage />} />
      </Routes>
    </>
  );
}
