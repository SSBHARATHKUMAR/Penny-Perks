import { Link } from "react-router-dom";
import { Seo } from "../components/ui";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" />
      <section className="spotlight px-5 pt-44 pb-24 text-center">
        <p className="font-mono text-6xl font-bold" style={{ color: "#67D5E8" }}>404</p>
        <h1 className="font-display text-4xl font-black mt-4">This page took the day off</h1>
        <p className="mt-3" style={{ color: "#8996A8" }}>The page you&apos;re looking for doesn&apos;t exist (or moved).</p>
        <Link to="/" className="btn-primary mt-8">Back to home</Link>
      </section>
    </>
  );
}
