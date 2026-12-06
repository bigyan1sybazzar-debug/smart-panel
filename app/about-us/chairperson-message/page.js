import PageHero from "@/components/PageHero";
import { readDB } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Chairperson's Message | Smart Panel Nepal" };

export default function ChairpersonPage() {
  const { about } = readDB();
  const c = about.chairperson;
  const paragraphs = (c.message || "").split("\n").filter(Boolean);

  return (
    <div>
      <PageHero crumb="About Us" title="CEO Message" />
      <div className="container-page py-12 md:py-16 grid md:grid-cols-3 gap-8 md:gap-12 items-start">
        <div className="md:col-span-1 bg-white p-4 rounded-2xl border border-gray-200 shadow-sm text-center">
          <div className="aspect-[9/16] rounded-xl overflow-hidden relative shadow-inner bg-black mb-4">
            <iframe
              src="https://www.youtube.com/embed/D5z4h9SVVgA"
              title={c.name ? `${c.name} - CEO Message` : "CEO Message"}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <h3 className="font-display font-bold text-lg text-brand-blue-dark">{c.name}</h3>
          <p className="text-xs sm:text-sm text-brand-orange font-semibold mt-0.5">{c.title}</p>
        </div>
        <div className="md:col-span-2 space-y-6">
          {paragraphs.map((para, i) => (
            <p
              key={i}
              className={
                "text-lg leading-relaxed text-gray-700" +
                (i === 0
                  ? " first-letter:text-4xl first-letter:font-display first-letter:font-extrabold first-letter:text-brand-green first-letter:mr-1"
                  : "")
              }
            >
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

