import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] items-center bg-black px-4 text-paper sm:px-8">
      <div className="mx-auto w-full max-w-[1320px] pt-24">
        <p className="hud mb-6 text-[#777]">404</p>
        <h1 className="display text-[clamp(2.8rem,8vw,7rem)]">This page took a day off.</h1>
        <div className="btn-row mt-8"><Link href="/" className="btn btn-primary btn-md">Go back home <span className="arrow" aria-hidden="true">→</span></Link></div>
      </div>
    </div>
  );
}
