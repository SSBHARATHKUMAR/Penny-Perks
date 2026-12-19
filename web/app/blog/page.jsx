import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Placeholder from '@/components/Placeholder';

export const metadata = { title: 'Blog', description: 'Notes and stories from the Penny Perks team.', alternates: { canonical: '/blog' } };

export default function BlogPage() {
  return (
    <>
      <PageHero title="Blog" />
      <section className="section-pad bg-black text-paper">
        <div className="mx-auto max-w-[1600px]">
          <Reveal>
            <div className="max-w-[900px] border border-white/10 bg-[#080808] p-8 sm:p-10">
              <p className="hud mb-4 text-[14px] text-[#777] ">Coming soon</p>
              <Placeholder>[Add: blog posts]</Placeholder>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
