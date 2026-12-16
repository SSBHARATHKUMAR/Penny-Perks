import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteLayout({ children }) {
  return (
    <div className="min-h-screen" style={{ background: "#080808", color: "#F6F3EC" }}>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
