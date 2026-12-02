export default `<section class="page-view" id="view-home">
  <!-- 1. BRIGHT DAYLIGHT HERO REEL (Zero Black Overlay — White & ZAP Red Theme) -->
  <div class="relative min-h-[580px] sm:min-h-[650px] flex flex-col justify-between overflow-hidden bg-zap-soft">
    <!-- Bright Un-darkened Cinematic Photo Slides -->
    <div class="absolute inset-0 z-0">
      <div class="cinema-slide active absolute inset-0" data-slide="0">
        <video aria-label="Air travel connecting the world" class="w-full h-full object-cover max-w-full" autoplay loop
          muted playsinline poster="/img/31fb1a728e.jpg" preload="metadata">
          <source src="/Video/homepage1.mp4" type="video/mp4" />
        </video>
      </div>
      <div class="cinema-slide absolute inset-0" data-slide="1">
        <video aria-label="Japanese inns and short-term rentals" class="w-full h-full object-cover max-w-full" autoplay
          loop muted playsinline poster="/img/h3.png" preload="metadata">
          <source src="/Video/homepage2.mp4" type="video/mp4" />
        </video>
      </div>
      <div class="cinema-slide absolute inset-0" data-slide="2">
        <img alt="Angkor Wat and Bali" class="w-full h-full object-cover animate-kenburns max-w-full"
          data-photo="global" src="/img/h1.png" />
      </div>
      <div class="cinema-slide absolute inset-0" data-slide="3">
        <video aria-label="Phnom Penh, Cambodia asset building" class="w-full h-full object-cover max-w-full" autoplay
          loop muted playsinline poster="/img/a1f208c820.jpg" preload="metadata">
          <source src="/Video/homepage3.mp4" type="video/mp4" />
        </video>
      </div>
      <div class="cinema-slide absolute inset-0" data-slide="4">
        <video aria-label="Education and local jobs in Siem Reap" class="w-full h-full object-cover max-w-full" autoplay
          loop muted playsinline poster="/img/3580cf7ed3.jpg" preload="metadata">
          <source src="/Video/homepage4.mp4" type="video/mp4" />
        </video>
      </div>
      <!-- Soft Luminous White Gradient on Left for Crisp Readability (No Black!) -->
      <div class="absolute inset-0 hero-cloud-overlay">
      </div>
    </div>
    <!-- Bright Editorial Hero Copy -->
    <div class="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-auto py-12">
      <div class="max-w-2xl space-y-6">
        <div
          class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zap-red text-white text-xs sm:text-sm font-bold tracking-widest uppercase shadow-sm">
          <span id="hero-chapter-sub">ZEAL ASPIRATION PARTNER</span>
        </div>
        <h1
          class="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.2] font-serif-jp text-neutral-900"
          id="hero-dynamic-title">
          When passion connects,<br />
          <span class="text-zap-red">the world’s travel and future</span><br />
          become far more exciting.
        </h1>
        <p class="text-neutral-700 text-base sm:text-xl leading-relaxed font-medium" id="hero-dynamic-desc">
          Connecting Japan, Cambodia and Indonesia, a partner who runs beside you with the rationality of AI and 10
          years of passion.
        </p>
        <div class="pt-2 flex flex-wrap gap-4">
          <button
            class="px-8 py-4 rounded-full font-bold text-base bg-zap-red hover:bg-zap-crimson text-white shadow-md transition-all"
            id="hero-scroll-services" type="button">
            View the 4 business areas
          </button>
          <a class="nav-trigger px-8 py-4 rounded-full font-bold text-base bg-white hover:bg-zap-soft text-zap-red border-2 border-zap-red shadow-sm transition-all"
            data-nav="why-foundation" href="/en/why-foundation">Why ZAP is chosen</a>
        </div>
      </div>
    </div>
    <!-- ZAP Red Chapter Selector Bar -->
    <div class="relative z-10 bg-zap-red text-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2">
          <button
            class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-white text-zap-red shadow-sm transition-all"
            data-chapter="0" type="button">
            Beginning
          </button>
          <button
            class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:bg-white/20 transition-all"
            data-chapter="1" type="button">
            Japan Stays
          </button>
          <button
            class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:bg-white/20 transition-all"
            data-chapter="2" type="button">
            World Travel
          </button>
          <button
            class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:bg-white/20 transition-all"
            data-chapter="3" type="button">
            Asset Building
          </button>
          <button
            class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:bg-white/20 transition-all"
            data-chapter="4" type="button">
            Education &amp; Jobs
          </button>
        </div>
        <button
          class="px-4 py-1.5 rounded-full text-xs font-bold bg-white/20 hover:bg-white/30 text-white transition-colors"
          id="reel-pause-btn" type="button">Ⅱ Pause</button>
      </div>
    </div>
  </div>
  <!-- 2. OUR VISION (Pure White Background + ZAP Red Accents) -->
  <div class="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white">
    <div class="max-w-4xl mx-auto text-center space-y-7">
      <span
        class="inline-block px-4 py-1 rounded-full bg-zap-soft text-zap-red font-bold text-xs tracking-widest uppercase">OUR
        VISION</span>
      <h2 class="text-3xl sm:text-5xl font-bold text-neutral-900 font-serif-jp leading-snug">
        AI alone cannot move the human heart.<br />
        That is why we run alongside you with<span class="text-zap-red">“AI × Human Passion”</span>every step of the
        way.
      </h2>
      <p class="text-neutral-600 text-base sm:text-lg leading-loose">
        ZAP (ZEAL ASPIRATION PARTNER) is a partner company of passionate, ambitious people who team up with owners and
        take on challenges together.<br class="hidden sm:inline" />
        We combine the rationality of cutting-edge AI and our “industry-lowest price guarantee (¥8,000 per property per
        month)” with 10 years of short-term rental experience and “warmer, more caring human eyes and phone support than
        anyone,” supporting accommodation and asset management in Japan, Cambodia, Indonesia and around the world.
      </p>
    </div>
  </div>
  <!-- 2b. ABOUT ZAP / MAIN BUSINESS / STRENGTHS / ACHIEVEMENTS (content update only) -->
  <div class="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-zap-soft border-y border-red-100" id="zap-about-extra">
    <div class="max-w-6xl mx-auto space-y-14">
      <div class="max-w-4xl mx-auto text-center space-y-5">
        <span
          class="inline-block px-4 py-1 rounded-full bg-white text-zap-red font-bold text-xs tracking-widest uppercase border border-red-100">ABOUT
          ZAP</span>
        <h2 class="text-3xl sm:text-4xl font-bold text-neutral-900 font-serif-jp leading-snug">
          Established in 2017 — a Cambodia-based partner company supporting business and operations.
        </h2>
        <p class="text-neutral-600 text-base sm:text-lg leading-loose">
          ZAP ZEAL ASPIRATION PARTNER ASIA CO.,LTD. is a Cambodia-based company established in 2017, providing business
          support solutions and operational assistance with a reliable, well-organized team.
        </p>
      </div>
      <div class="space-y-6">
        <div class="text-center space-y-2">
          <span class="text-sm font-bold tracking-widest text-zap-red uppercase block">MAIN BUSINESS</span>
          <h3 class="text-2xl sm:text-3xl font-bold text-neutral-900">
            Main Business Activities
          </h3>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">01</span>
            <h4 class="text-lg font-bold text-neutral-900">
              Private Accommodation Management
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Private Accommodation Management
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">02</span>
            <h4 class="text-lg font-bold text-neutral-900">
              Reservation and Booking Support
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Reservation and Booking Support
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">03</span>
            <h4 class="text-lg font-bold text-neutral-900">
              Multilingual Guest Communication
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Multilingual Guest Communication
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">04</span>
            <h4 class="text-lg font-bold text-neutral-900">
              Customer Service and Call Center Operations
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Customer Service and Call Center Operations
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">05</span>
            <h4 class="text-lg font-bold text-neutral-900">
              Translation and Language Support
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Translation and Language Support
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">06</span>
            <h4 class="text-lg font-bold text-neutral-900">
              Email and Communication Management
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Email and Communication Management
            </p>
          </div>
        </div>
      </div>
      <div class="space-y-6">
        <div class="text-center space-y-2">
          <span class="text-sm font-bold tracking-widest text-zap-red uppercase block">OUR STRENGTHS</span>
          <h3 class="text-2xl sm:text-3xl font-bold text-neutral-900">
            Our Strengths
          </h3>
        </div>
        <div class="bg-white rounded-3xl border border-red-100 shadow-sm p-8 sm:p-10">
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 text-neutral-700 text-base">
            <li class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>Experienced and professional
              employees
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>International customer support
              experience
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>Multilingual communication
              capabilities
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>Reliable operational support
            </li>
            <li class="flex items-start gap-3 md:col-span-2">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>A strong commitment to customer
              satisfaction
            </li>
          </ul>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div class="bg-zap-red text-white rounded-3xl p-8 sm:p-10 shadow-md text-center space-y-3">
          <p class="text-xs font-bold tracking-widest uppercase text-white/90">
            ACHIEVEMENT
          </p>
          <p class="text-4xl sm:text-5xl font-black tracking-tight">
            2017<span class="text-lg font-bold">Established</span>
          </p>
          <p class="text-white/90 text-sm sm:text-base">
            Established in Cambodia in 2017.
          </p>
        </div>
        <div class="bg-zap-red text-white rounded-3xl p-8 sm:p-10 shadow-md text-center space-y-3">
          <p class="text-xs font-bold tracking-widest uppercase text-white/90">
            ACHIEVEMENT
          </p>
          <p class="text-4xl sm:text-5xl font-black tracking-tight">
            10,000<span class="text-lg font-bold">+ guests supported</span>
          </p>
          <p class="text-white/90 text-sm sm:text-base">
            We have supported communication with more than 10,000 guests.
          </p>
        </div>
      </div>
    </div>
  </div>
  <!-- 3. FLOWING PHOTO STREAM (Bright Gallery Strip) -->
  <div class="py-6 bg-white overflow-hidden">
    <div class="marquee-track gap-6 px-3">
      <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100"
        data-nav="service-tours" href="/en/service-tours"> <img alt="Flights connecting the world"
          class="w-full h-full object-cover max-w-full" data-photo="airport" src="/img/31fb1a728e.jpg" /> <span
          class="gallery-label">Travel &amp; Tours</span> </a> <a
        class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100"
        data-nav="service-japan" href="/en/service-japan"> <img alt="Japanese short-term rentals and hotels"
          class="w-full h-full object-cover max-w-full" data-photo="japan" src="/img/h3.png" /> <span
          class="gallery-label">Accommodation in Japan</span> </a> <a
        class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100"
        data-nav="service-tours" href="/en/service-tours"> <img alt="Angkor Wat and Bali"
          class="w-full h-full object-cover max-w-full" data-photo="global" src="/img/bali_cambodia.jpg" /> <span
          class="gallery-label">Bali &amp; Cambodia Travel</span> </a> <a
        class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100"
        data-nav="service-consulting" href="/en/service-consulting"> <img alt="Phnom Penh cityscape"
          class="w-full h-full object-cover max-w-full" data-photo="cambodia" src="/img/a1f208c820.jpg" /> <span
          class="gallery-label">Cambodia Operations</span> </a> <a
        class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100"
        data-nav="why-foundation" href="/en/why-foundation"> <img alt="Primary school in Siem Reap"
          class="w-full h-full object-cover max-w-full" data-photo="foundation" src="/img/3580cf7ed3.jpg" /> <span
          class="gallery-label">Education &amp; Community</span> </a>
      <!-- Duplicate for seamless loop -->
      <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100"
        data-nav="service-tours" href="/en/service-tours"> <img alt="Flights connecting the world"
          class="w-full h-full object-cover max-w-full" data-photo="airport" src="/img/31fb1a728e.jpg" /> <span
          class="gallery-label">Travel &amp; Tours</span> </a> <a
        class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100"
        data-nav="service-japan" href="/en/service-japan"> <img alt="Japanese short-term rentals and hotels"
          class="w-full h-full object-cover max-w-full" data-photo="japan" src="/img/h3.png" /> <span
          class="gallery-label">Accommodation in Japan</span> </a> <a
        class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100"
        data-nav="service-tours" href="/en/service-tours"> <img alt="Angkor Wat and Bali"
          class="w-full h-full object-cover max-w-full" data-photo="global" src="/img/bali_cambodia.jpg" /> <span
          class="gallery-label">Bali &amp; Cambodia Travel</span> </a> <a
        class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100"
        data-nav="service-consulting" href="/en/service-consulting"> <img alt="Phnom Penh cityscape"
          class="w-full h-full object-cover max-w-full" data-photo="cambodia" src="/img/a1f208c820.jpg" /> <span
          class="gallery-label">Cambodia Operations</span> </a> <a
        class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100"
        data-nav="why-foundation" href="/en/why-foundation"> <img alt="Primary school in Siem Reap"
          class="w-full h-full object-cover max-w-full" data-photo="foundation" src="/img/3580cf7ed3.jpg" /> <span
          class="gallery-label">Education &amp; Community</span> </a>
    </div>
  </div>
  <!-- 4. FOUR BUSINESS PILLARS (Warm Soft Rose-White Background & Red Accent Cards) -->
  <div class="bg-zap-soft py-24 px-4 sm:px-6 lg:px-8 border-y border-red-100" id="home-services-section">
    <div class="max-w-7xl mx-auto">
      <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span class="text-sm font-bold tracking-widest text-zap-red uppercase block">OUR SERVICES</span>
        <h2 class="text-3xl sm:text-4xl font-bold text-neutral-900">
          Four Business Areas
        </h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
        <!-- 01: Japan -->
        <div
          class="bg-white rounded-2xl overflow-hidden border border-red-100 shadow-sm card-clean flex flex-col justify-between group">
          <div>
            <div class="relative h-64 overflow-hidden">
              <img alt="日本の民泊・ホテル運営代行"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 max-w-full"
                data-photo="japan" src="/img/h3.png" /> <span
                class="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-zap-red text-white text-xs font-bold shadow">Industry’s
                Lowest Price Guarantee | ¥8,000 per property per month</span>
            </div>
            <div class="p-8 space-y-3">
              <h3 class="text-2xl font-bold text-neutral-900">
                Japan Short-Term Rental &amp; Hotel Management
              </h3>
              <p class="text-neutral-600 text-base leading-relaxed">
                AI plus human eyes manage your property 24 hours a day, including phone support, at a guaranteed
                industry-low ¥8,000 per property per month. We cover Airbnb and Booking.com as well as Japanese booking
                sites, building outstanding marketing and sales results.
              </p>
            </div>
          </div>
          <div class="px-8 pb-8">
            <a class="nav-trigger w-full py-4 px-6 rounded-xl font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white transition-colors flex items-center justify-between"
              data-nav="service-japan" href="/en/service-japan"> <span>Learn more about Japan short-term rental
                management</span> <span>→</span> </a>
          </div>
        </div>
        <!-- 02: Global -->
        <div
          class="bg-white rounded-2xl overflow-hidden border border-red-100 shadow-sm card-clean flex flex-col justify-between group">
          <div>
            <div class="relative h-64 overflow-hidden">
              <img alt="世界の民泊運営代行"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 max-w-full"
                data-photo="global" src="/img/bali_cambodia.jpg" /> <span
                class="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-zap-red text-white text-xs font-bold shadow">SERVICE
                02</span>
            </div>
            <div class="p-8 space-y-3">
              <h3 class="text-2xl font-bold text-neutral-900">
                Global Short-Term Rental Management
              </h3>
              <p class="text-neutral-600 text-base leading-relaxed">
                Drawing on our hands-on operations in Cambodia and Indonesia, we support accommodation worldwide online,
                in multiple languages, 24 hours a day.
              </p>
            </div>
          </div>
          <div class="px-8 pb-8">
            <a class="nav-trigger w-full py-4 px-6 rounded-xl font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white transition-colors flex items-center justify-between"
              data-nav="service-global" href="/en/service-global"> <span>Learn more about global short-term rental
                management</span> <span>→</span> </a>
          </div>
        </div>
        <!-- 03: Consulting -->
        <div
          class="bg-white rounded-2xl overflow-hidden border border-red-100 shadow-sm card-clean flex flex-col justify-between group">
          <div>
            <div class="relative h-64 overflow-hidden">
              <img alt="カンボジア資産形成・運用コンサルティング"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 max-w-full"
                data-photo="cambodia" src="/img/a1f208c820.jpg" /> <span
                class="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-zap-red text-white text-xs font-bold shadow">SERVICE
                03</span>
            </div>
            <div class="p-8 space-y-3">
              <h3 class="text-2xl font-bold text-neutral-900">
                Cambodia Consulting
              </h3>
              <p class="text-neutral-600 text-base leading-relaxed">
                Using our 10-year local network, we offer asset-building advice in Cambodia, property and short-term
                rental management advice, and support for business trips and site visits.
              </p>
            </div>
          </div>
          <div class="px-8 pb-8">
            <a class="nav-trigger w-full py-4 px-6 rounded-xl font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white transition-colors flex items-center justify-between"
              data-nav="service-consulting" href="/en/service-consulting"> <span>Learn more about Cambodia asset
                building &amp; investment</span> <span>→</span> </a>
          </div>
        </div>
        <!-- 04: ZAP Tours -->
        <div
          class="bg-white rounded-2xl overflow-hidden border border-red-100 shadow-sm card-clean flex flex-col justify-between group">
          <div>
            <div class="relative h-64 overflow-hidden">
              <img alt="ZAP Tours"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 max-w-full"
                data-photo="airport" src="/img/31fb1a728e.jpg" /> <span
                class="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-zap-red text-white text-xs font-bold shadow">SERVICE
                04</span>
            </div>
            <div class="p-8 space-y-3">
              <h3 class="text-2xl font-bold text-neutral-900">
                ZAP Tours
              </h3>
              <p class="text-neutral-600 text-base leading-relaxed">
                From arranging domestic trips in Cambodia, including Siem Reap, to overseas tours to Bali, Indonesia,
                where we manage our own properties.
              </p>
            </div>
          </div>
          <div class="px-8 pb-8">
            <a class="nav-trigger w-full py-4 px-6 rounded-xl font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white transition-colors flex items-center justify-between"
              data-nav="service-tours" href="/en/service-tours"> <span>See ZAP Tours details</span> <span>→</span> </a>
          </div>
        </div>
      </div>
      <div class="mt-10 text-center">
        <a class="nav-trigger inline-flex items-center gap-2 rounded-full bg-zap-red px-7 py-4 font-bold text-white shadow-sm transition-colors hover:bg-zap-crimson"
          data-nav="service-information" href="/en/service-information">Explore our services<span
            aria-hidden="true">→</span> </a>
      </div>
    </div>
  </div>
  <!-- 5. ZAP FOUNDATION STORY (Bright White Section) -->
  <div class="bg-white py-24 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div class="lg:col-span-6 rounded-2xl overflow-hidden shadow-lg border-4 border-zap-soft">
        <img alt="ZAP Foundation" class="w-full h-80 sm:h-96 object-cover max-w-full" data-photo="foundation"
          src="/img/3580cf7ed3.jpg" />
      </div>
      <div class="lg:col-span-6 space-y-6">
        <span
          class="inline-block px-4 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold tracking-widest uppercase">ZAP
          FOUNDATION</span>
        <h2 class="text-3xl sm:text-4xl font-bold text-neutral-900 font-serif-jp leading-snug">
          Education for children, jobs for adults.<br />
          Circulating money locally to create the future.
        </h2>
        <p class="text-neutral-600 text-base leading-loose">
          Why do we work harder than anyone? Because we protect the “lives, education and jobs” that lie beyond sales.
          In Siem Reap, where the tourism industry has been hit hard, we create jobs ourselves and keep giving back to
          the next generation, for example by donating computers to local elementary schools. As part of our educational
          activities, we also work with YouArt Academy and the YouArt Foundation to support children’s learning and
          growth in the local community.
        </p>
        <div class="bg-zap-soft border border-red-100 rounded-2xl p-6 space-y-2">
          <p class="text-sm font-bold text-zap-red tracking-wider">
            Education Partner: YouArt
          </p>
          <p class="text-sm text-neutral-600 leading-relaxed">
            As part of our educational activities, ZAP cooperates with YouArt Academy and YouArt Foundation to support
            children's learning and growth in the local community.
          </p>
        </div>
        <div class="pt-2 flex flex-wrap gap-4">
          <a class="nav-trigger px-7 py-4 rounded-full font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white shadow-sm transition-colors"
            data-nav="why-foundation" href="/en/why-foundation">Read the CEO’s message &amp; philosophy →</a> <a
            class="open-contact-trigger px-7 py-4 rounded-full font-bold text-sm border-2 border-zap-red text-zap-red hover:bg-zap-soft transition-colors"
            href="/en/contact">Partner with ZAP (free consultation)</a>
        </div>
      </div>
    </div>
  </div>
</section>`;
