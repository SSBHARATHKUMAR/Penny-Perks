import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteLayout({ children }) {
  return (
    <div className="min-h-screen" style={{ background: "#35152F", color: "#F7F0E8" }}>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
