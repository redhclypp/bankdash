import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import CreditCardsPage from "./pages/CreditCardsPage";
import ServicesPage from "./pages/ServicesPage";
import SettingPage from "./pages/SettingPage";

function Placeholder({ name }: { name: string }) {
  return (
    <div className="rounded-2xl bg-white border border-slate-100 p-10 text-slate-400">
      Halaman <span className="font-semibold text-ink">{name}</span> belum ada di desain Figma yang dilampirkan.
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/credit-cards" replace />} />
        <Route path="/transactions" element={<Placeholder name="Transactions" />} />
        <Route path="/accounts" element={<Placeholder name="Accounts" />} />
        <Route path="/investments" element={<Placeholder name="Investments" />} />
        <Route path="/credit-cards" element={<CreditCardsPage />} />
        <Route path="/loans" element={<Placeholder name="Loans" />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/privileges" element={<Placeholder name="My Privileges" />} />
        <Route path="/settings" element={<SettingPage />} />
      </Route>
    </Routes>
  );
}
