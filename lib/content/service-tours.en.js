export default `<section class="page-view bg-white" id="view-service-tours">
  <div class="bg-zap-soft border-b border-red-100 py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div class="lg:col-span-7 space-y-4">
        <h1 class="text-3xl sm:text-5xl font-bold font-serif-jp text-neutral-900 leading-tight">
          ZAP Tours
        </h1>
        <p class="text-neutral-600 text-base sm:text-lg leading-relaxed pt-1">
          Explore travel ideas for Japan, Indonesia, and Cambodia. Please contact us to confirm details and whether arrangements are available.
        </p>
      </div>
      <div class="lg:col-span-5">
        <div class="rounded-2xl overflow-hidden shadow-md border-4 border-white">
          <img alt="ZAP Tours" class="w-full h-64 object-cover max-w-full" data-photo="airport" src="/img/31fb1a728e.jpg"/>
        </div>
      </div>
    </div>
  </div>
  <div class="max-w-7xl mx-auto py-14 sm:py-20 px-4 sm:px-6 lg:px-8 space-y-10">
    <div class="space-y-4">
      <h2 class="text-2xl sm:text-3xl font-bold text-neutral-900">
        Choose a country to explore tours
      </h2>
      <div aria-label="ツアーの国を選択" class="grid grid-cols-1 sm:grid-cols-3 gap-3" role="group">
        <a class="nav-trigger tour-country-btn rounded-2xl border-2 border-red-100 bg-white px-5 py-4 text-left font-bold text-neutral-700 transition hover:border-zap-red hover:bg-zap-soft hover:shadow-md" data-nav="tour-japan" href="/en/tour-japan">🇯🇵 Japan</a> <a class="nav-trigger tour-country-btn rounded-2xl border-2 border-red-100 bg-white px-5 py-4 text-left font-bold text-neutral-700 transition hover:border-zap-red hover:bg-zap-soft hover:shadow-md" data-nav="tour-indonesia" href="/en/tour-indonesia">🇮🇩 Indonesia</a> <a class="nav-trigger tour-country-btn rounded-2xl border-2 border-red-100 bg-white px-5 py-4 text-left font-bold text-neutral-700 transition hover:border-zap-red hover:bg-zap-soft hover:shadow-md" data-nav="tour-cambodia" href="/en/tour-cambodia">🇰🇭 Cambodia</a>
      </div>
      <p class="text-sm text-neutral-600">
        Choose a country to open its tour page.
      </p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7" id="tour-card-grid">
    </div>
  </div>
  <section class="mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="zap-recommended-tour-packages">
    <div class="mb-5">
      <h2 class="text-2xl font-extrabold text-neutral-900">
        More Suggested Tour Packages
      </h2>
      <p class="text-neutral-600 mt-2">
        These are additional ideas, not confirmation that ZAP currently operates or accepts bookings for them.
      </p>
    </div>
    <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="cambodia-suggested-0">
        <div class="bg-zap-soft">
          <img alt="Phnom Penh City Tour" class="w-full h-72 object-cover" loading="lazy" src="/img/41bb139a9f.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="en" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">Cambodia • Phnom Penh</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              Phnom Penh City Tour
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              A city experience idea featuring the Royal Palace area, riverside, museums and local markets.
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">Highlights:</strong>Royal Palace area, riverside, museums and markets
              </p>
              <p>
                <strong class="text-neutral-800">Estimated duration:</strong>To be confirmed
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">Before you book</strong>
              <p>
                Some tours are available to book; others are itinerary ideas. Please contact us to confirm availability for your dates.
              </p>
              <p>
                <strong style="color:#262626">Price: Request a tailored quotation</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  Preferred date and number of guests
                </li>
                <li>
                  Meeting point and pickup availability
                </li>
                <li>
                  Preferred language and guide availability
                </li>
                <li>
                  What is included: transport, admission, meals, etc.
                </li>
                <li>
                  Cancellation and change conditions
                </li>
              </ul>
              <p style="margin-top:.5rem">
                Contact ZAP on WhatsApp to ask about availability and a quotation.
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                View details
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/en/contact">Booking inquiry</a>
            </div>
          </div>
        </div>
      </article>
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="cambodia-suggested-1">
        <div class="bg-zap-soft">
          <img alt="Koh Rong Island Tour" class="w-full h-72 object-cover" loading="lazy" src="/img/Cambodia_Tour/Koh_Rong_Island_Tour/koh-rong-beach-long-set.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="en" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">Cambodia • Koh Rong</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              Koh Rong Island Tour
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              An island escape idea with beaches, nature and time to relax.
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">Highlights:</strong>Koh Rong, beaches and island viewpoints
              </p>
              <p>
                <strong class="text-neutral-800">Estimated duration:</strong>To be confirmed
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">Before you book</strong>
              <p>
                Some tours are available to book; others are itinerary ideas. Please contact us to confirm availability for your dates.
              </p>
              <p>
                <strong style="color:#262626">Price: Request a tailored quotation</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  Preferred date and number of guests
                </li>
                <li>
                  Meeting point and pickup availability
                </li>
                <li>
                  Preferred language and guide availability
                </li>
                <li>
                  What is included: transport, admission, meals, etc.
                </li>
                <li>
                  Cancellation and change conditions
                </li>
              </ul>
              <p style="margin-top:.5rem">
                Contact ZAP on WhatsApp to ask about availability and a quotation.
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                View details
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/en/contact">Booking inquiry</a>
            </div>
          </div>
        </div>
      </article>
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="indonesia-suggested-2">
        <div class="bg-zap-soft">
          <img alt="Mount Batur Sunrise Tour" class="w-full h-72 object-cover" loading="lazy" src="/img/Indonesia_Tours/Mount_Batur_Sunrise_Tour/main.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="en" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">Indonesia • Mount Batur</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              Mount Batur Sunrise Tour
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              An early-start trip idea to experience sunrise and mountain scenery.
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">Highlights:</strong>Mount Batur and sunrise viewpoints
              </p>
              <p>
                <strong class="text-neutral-800">Estimated duration:</strong>To be confirmed
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">Before you book</strong>
              <p>
                Some tours are available to book; others are itinerary ideas. Please contact us to confirm availability for your dates.
              </p>
              <p>
                <strong style="color:#262626">Price: Request a tailored quotation</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  Preferred date and number of guests
                </li>
                <li>
                  Meeting point and pickup availability
                </li>
                <li>
                  Preferred language and guide availability
                </li>
                <li>
                  What is included: transport, admission, meals, etc.
                </li>
                <li>
                  Cancellation and change conditions
                </li>
              </ul>
              <p style="margin-top:.5rem">
                Contact ZAP on WhatsApp to ask about availability and a quotation.
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                View details
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/en/contact">Booking inquiry</a>
            </div>
          </div>
        </div>
      </article>
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="japan-suggested-3">
        <div class="bg-zap-soft">
          <img alt="Osaka Food &amp; City Tour" class="w-full h-72 object-cover" loading="lazy" src="/img/Japan_Tours/Osaka_Food_City_Tour/osaka-food-city.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="en" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">Japan • Osaka</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              Osaka Food &amp; City Tour
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              An Osaka experience idea focused on food culture, shopping and city walks.
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">Highlights:</strong>Dotonbori, Namba and local markets
              </p>
              <p>
                <strong class="text-neutral-800">Estimated duration:</strong>To be confirmed
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">Before you book</strong>
              <p>
                Some tours are available to book; others are itinerary ideas. Please contact us to confirm availability for your dates.
              </p>
              <p>
                <strong style="color:#262626">Price: Request a tailored quotation</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  Preferred date and number of guests
                </li>
                <li>
                  Meeting point and pickup availability
                </li>
                <li>
                  Preferred language and guide availability
                </li>
                <li>
                  What is included: transport, admission, meals, etc.
                </li>
                <li>
                  Cancellation and change conditions
                </li>
              </ul>
              <p style="margin-top:.5rem">
                Contact ZAP on WhatsApp to ask about availability and a quotation.
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                View details
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/en/contact">Booking inquiry</a>
            </div>
          </div>
        </div>
      </article>
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="japan-suggested-4">
        <div class="bg-zap-soft">
          <img alt="Nara Day Trip" class="w-full h-72 object-cover" loading="lazy" src="/img/Japan_Tours/Nara_Day_Trip/nara-day-trip.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="en" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">Japan • Nara</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              Nara Day Trip
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              A day-trip idea featuring Nara Park deer, temples and historic streets.
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">Highlights:</strong>Nara Park, Todai-ji and Naramachi
              </p>
              <p>
                <strong class="text-neutral-800">Estimated duration:</strong>To be confirmed
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">Before you book</strong>
              <p>
                Some tours are available to book; others are itinerary ideas. Please contact us to confirm availability for your dates.
              </p>
              <p>
                <strong style="color:#262626">Price: Request a tailored quotation</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  Preferred date and number of guests
                </li>
                <li>
                  Meeting point and pickup availability
                </li>
                <li>
                  Preferred language and guide availability
                </li>
                <li>
                  What is included: transport, admission, meals, etc.
                </li>
                <li>
                  Cancellation and change conditions
                </li>
              </ul>
              <p style="margin-top:.5rem">
                Contact ZAP on WhatsApp to ask about availability and a quotation.
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                View details
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/en/contact">Booking inquiry</a>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</section>
`;
