import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteLayout({ children }) {
  return (
    <div className="min-h-screen" style={{ background: "#101827", color: "#EAF0F8" }}>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
