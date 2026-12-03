import Image from "next/image";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      {/* Contact Content */}
      <section className="mx-auto max-w-3xl pb-20">
        <p className="mb-4 text-sm uppercase tracking-widest text-gray-600">
          Ways to Reach Us
        </p>

        <h1 className="mb-8 text-5xl font-bold text-gray-900 md:text-6xl">
          Contact
        </h1>

        <div className="space-y-8 text-xl leading-relaxed text-gray-800 md:text-2xl">
          <ul className="list-disc space-y-3 pl-8">
            <li>Book suggestions: Tell us what we should add to the shelf.</li>

            <li>
              Corrections: Spotted an error? Let us know so we can fix it.
            </li>

            <li>
              Careers: Interested in joining Tiny Library? Send a short note and
              we&apos;ll get back to you.
            </li>
          </ul>

          <p>
            Email:{" "}
            <a
              href="mailto:hello@tinylibrary.example"
              className="underline underline-offset-4 hover:text-gray-600"
            >
              hello@tinylibrary.example
            </a>
          </p>

          <p>
            We&apos;re a small team, so we don&apos;t list a phone number. Email
            is best.
          </p>
        </div>
      </section>

      {/* Bottom Logo Section */}
      <section className="border-t border-gray-200 py-16">
        <div className="flex justify-center">
          <Image
            src="/tinylibrary-logo.webp"
            alt="Tiny Library Logo"
            width={220}
            height={220}
            className="w-auto"
          />
        </div>
      </section>
    </main>
  );
}
