import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      {/* Hero Section */}
      <section className="grid gap-12 border-b border-gray-200 pb-16 lg:grid-cols-2 lg:items-center">
        <div className="relative h-[420px] overflow-hidden">
          <Image
            src="/about.jpg"
            alt="Tiny Library"
            fill
            className="object-cover"
          />
        </div>

        <div className="space-y-8">
          <div>
            <p className="mb-4 text-sm uppercase tracking-widest text-gray-600">
              About Tiny Library
            </p>

            <h1 className="mb-6 text-5xl font-bold leading-tight text-gray-900">
              Small shelf, big impact
            </h1>

            <p className="max-w-lg text-xl leading-relaxed text-gray-700">
              Tiny Library started as a simple idea: make it easier for curious
              readers to actually find books they&apos;ll love, not just scroll
              endless lists. Every title here is chosen with care, not
              algorithms.
            </p>
          </div>

          <Link
            href="/about/contact"
            className="inline-flex border-2 border-gray-700 px-8 py-4 text-sm uppercase tracking-wide transition hover:bg-gray-900 hover:text-white"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* Key Features */}
      <section className="grid gap-8 border-b border-gray-200 py-16 md:grid-cols-3">
        <article className="md:border-r md:border-gray-300 md:pr-8">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">
            Curated, not crowded
          </h2>

          <p className="leading-relaxed text-gray-700">
            Tiny Library keeps the catalogue intentionally small so every book
            feels like a recommendation.
          </p>
        </article>

        <article className="md:border-r md:border-gray-300 md:px-8">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">
            Easy to browse
          </h2>

          <p className="leading-relaxed text-gray-700">
            Clear categories and simple descriptions make it quick to choose
            what you actually want to read next.
          </p>
        </article>

        <article className="md:pl-8">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">
            Readers first
          </h2>

          <p className="leading-relaxed text-gray-700">
            Every part of Tiny Library is designed to help you spend less time
            searching and more time reading.
          </p>
        </article>
      </section>

      {/* Our Vision */}
      <section className="mx-auto max-w-3xl py-16">
        <h2 className="mb-8 text-6xl font-bold text-gray-900">Our Vision</h2>

        <p className="mb-10 text-2xl leading-relaxed text-gray-800">
          At Tiny Library, we believe a good book shouldn&apos;t be hard to
          find. Our vision is to create a small, carefully curated space where
          every title earns its place on the shelf and readers can trust that
          anything they pick up is worth their time.
        </p>

        <div className="mb-10 h-px w-48 bg-gray-400" />

        <p className="text-2xl leading-relaxed text-gray-800">
          Instead of overwhelming you with thousands of options, Tiny Library
          focuses on a modest collection that feels personal and approachable.
          We want readers to feel like they&apos;ve stepped into a cosy,
          well-loved library where someone has already done the hard work of
          sorting through the noise.
        </p>
      </section>
    </main>
  );
}
