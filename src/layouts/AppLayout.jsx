import { Outlet } from "react-router-dom";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import useTheme from "../hooks/useTheme";

const AppLayout = () => {
  const { theme } = useTheme();

  return (
    <div
      className="min-h-screen bg-slate-950 text-white transition-all duration-700"
      style={{
        backgroundImage: `radial-gradient(circle at top, ${theme.glow}, transparent 28%), linear-gradient(135deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
      }}
    >
      <Navbar />
      <main className="min-h-[70vh]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
