import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#171614] text-[#e7e2d9]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1b4332] text-[#faf9f6]">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                </svg>
              </span>
              <span className="font-serif text-xl font-medium text-white">
                LieArkJourney
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#a8a29a]">
              An editorial travel hotel booking portal showcasing firsthand
              stories, seasonal insights, and mountain retreats published by our
              partner hotels across India.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#a8a29a] uppercase">
              Destinations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#d6d0c4]">
              <li>
                <a href="#stories" className="hover:text-white">
                  Manali, Himachal Pradesh
                </a>
              </li>
              <li>
                <a href="#stories" className="hover:text-white">
                  Theog &amp; Shimla
                </a>
              </li>
              <li>
                <a href="#stories" className="hover:text-white">
                  Auli, Uttarakhand
                </a>
              </li>
              <li>
                <a href="#stories" className="hover:text-white">
                  Mussoorie, Doon Valley
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#a8a29a] uppercase">
              For Hoteliers &amp; Travelers
            </h3>
            <p className="mt-4 text-sm text-[#a8a29a]">
              Signed up as a partner hotel or returning traveler? Sign in to
              manage stories and booking inquiries.
            </p>
            <Link
              href="/login"
              className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-xs font-semibold text-[#171614] transition-colors hover:bg-[#e7e2d9]"
            >
              Go to Login Page
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#8f8980] sm:flex-row">
          <p>&copy; 2026 LieArkJourney. All rights reserved.</p>
          <p>Curated Himalayan hotel blogs &amp; stays</p>
        </div>
      </div>
    </footer>
  );
}
