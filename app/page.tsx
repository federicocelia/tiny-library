import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="w-full px-8 md:px-12 lg:px-20 xl:px-28 py-8">
      <section
        className="
          flex
          flex-col
          lg:flex-row
          lg:justify-between
          lg:items-center
          gap-12
          min-h-[80vh]
        "
      >
        {/* Left Section */}

        <div className="flex-1 max-w-2xl">
          <p className="mb-6 text-sm uppercase tracking-[0.2em] text-gray-600">
            Browse Books
          </p>

          <h1
            className="
              mb-8
              text-5xl
              font-bold
              leading-none
              md:text-6xl
              lg:text-7xl
            "
          >
            Find your next favourite book
          </h1>

          <p
            className="
              mb-10
              max-w-xl
              text-lg
              leading-relaxed
              text-gray-700
              md:text-xl
            "
          >
            A cosy corner of the web where readers discover hand-picked titles
            across every genre, from timeless classics to hidden indie gems.
          </p>

          <Link
            href="/books"
            className="
              inline-flex
              items-center
              justify-center
              border-2
              border-black
              px-8
              py-4
              text-lg
              font-medium
              tracking-wide
              transition-all
              duration-300
              hover:bg-black
              hover:text-white
              hover:shadow-lg
              hover:-translate-y-1
              active:translate-y-0
              active:scale-95
            "
          >
            BROWSE BOOKS
          </Link>
        </div>

        {/* Right Section */}

        <div className="flex flex-1 justify-center lg:justify-end">
          <Image
            src="/hero-image.png"
            alt="Tiny Library hero image"
            width={750}
            height={750}
            priority
            className="
              h-auto
              w-full
              max-w-md
              md:max-w-lg
              lg:max-w-xl
            "
          />
        </div>
      </section>
    </main>
  );
}
