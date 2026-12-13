import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteLayout({ children }) {
  return (
    <div className="min-h-screen" style={{ background: "#111216", color: "#F5F3EE" }}>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
