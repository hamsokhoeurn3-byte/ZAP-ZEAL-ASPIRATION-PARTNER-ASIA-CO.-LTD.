export default `<section class="page-view" id="view-home">
  <!-- 1. BRIGHT DAYLIGHT HERO REEL (Zero Black Overlay — White & ZAP Red Theme) -->
  <div class="relative min-h-[580px] sm:min-h-[650px] flex flex-col justify-between overflow-hidden bg-zap-soft">
    <!-- Bright Un-darkened Cinematic Photo Slides -->
    <div class="absolute inset-0 z-0">
      <div class="cinema-slide active absolute inset-0" data-slide="0">
        <video aria-label="连接世界的航空旅行" class="w-full h-full object-cover max-w-full" autoplay loop muted playsinline poster="/img/31fb1a728e.jpg" preload="metadata"><source src="/Video/homepage1.mp4" type="video/mp4"/></video>
      </div>
      <div class="cinema-slide absolute inset-0" data-slide="1">
        <video aria-label="日本旅馆与民宿" class="w-full h-full object-cover max-w-full" autoplay loop muted playsinline poster="/img/h3.png" preload="metadata"><source src="/Video/homepage2.mp4" type="video/mp4"/></video>
      </div>
      <div class="cinema-slide absolute inset-0" data-slide="2">
        <img alt="吴哥窟与巴厘岛" class="w-full h-full object-cover animate-kenburns max-w-full" data-photo="global" src="/img/h1.png"/>
      </div>
      <div class="cinema-slide absolute inset-0" data-slide="3">
        <video aria-label="柬埔寨金边资产建设" class="w-full h-full object-cover max-w-full" autoplay loop muted playsinline poster="/img/a1f208c820.jpg" preload="metadata"><source src="/Video/homepage3.mp4" type="video/mp4"/></video>
      </div>
      <div class="cinema-slide absolute inset-0" data-slide="4">
        <video aria-label="柬埔寨的教育与就业" class="w-full h-full object-cover max-w-full" autoplay loop muted playsinline poster="/img/3580cf7ed3.jpg" preload="metadata"><source src="/Video/homepage4.mp4" type="video/mp4"/></video>
      </div>
      <!-- Soft Luminous White Gradient on Left for Crisp Readability (No Black!) -->
      <div class="absolute inset-0 hero-cloud-overlay">
      </div>
    </div>
    <!-- Bright Editorial Hero Copy -->
    <div class="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-auto py-12">
      <div class="max-w-2xl space-y-6">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zap-red text-white text-xs sm:text-sm font-bold tracking-widest uppercase shadow-sm">
          <span id="hero-chapter-sub">ZEAL ASPIRATION PARTNER</span>
        </div>
        <h1 class="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.2] font-serif-jp text-neutral-900" id="hero-dynamic-title">
          当热情彼此连接，<br/>
          <span class="text-zap-red">世界旅行与未来</span><br/>
          将更加精彩。
        </h1>
        <p class="text-neutral-700 text-base sm:text-xl leading-relaxed font-medium" id="hero-dynamic-desc">
          连接日本、柬埔寨和印度尼西亚，以人工智能的效率与十年经验，成为与您并肩前行的伙伴。
        </p>
        <div class="pt-2 flex flex-wrap gap-4">
          <button class="px-8 py-4 rounded-full font-bold text-base bg-zap-red hover:bg-zap-crimson text-white shadow-md transition-all" id="hero-scroll-services" type="button">
            查看四大业务领域
          </button>
          <a class="nav-trigger px-8 py-4 rounded-full font-bold text-base bg-white hover:bg-zap-soft text-zap-red border-2 border-zap-red shadow-sm transition-all" data-nav="why-foundation" href="/zh/why-foundation">为何选择 ZAP</a>
        </div>
      </div>
    </div>
    <!-- ZAP Red Chapter Selector Bar -->
    <div class="relative z-10 bg-zap-red text-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2">
          <button class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-white text-zap-red shadow-sm transition-all" data-chapter="0" type="button">
            起点
          </button>
          <button class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:bg-white/20 transition-all" data-chapter="1" type="button">
            日本住宿
          </button>
          <button class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:bg-white/20 transition-all" data-chapter="2" type="button">
            环球旅行
          </button>
          <button class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:bg-white/20 transition-all" data-chapter="3" type="button">
            资产规划
          </button>
          <button class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:bg-white/20 transition-all" data-chapter="4" type="button">
            教育与就业
          </button>
        </div>
        <button class="px-4 py-1.5 rounded-full text-xs font-bold bg-white/20 hover:bg-white/30 text-white transition-colors" id="reel-pause-btn" type="button">
          Ⅱ 一時停止
        </button>
      </div>
    </div>
  </div>
  <!-- 2. OUR VISION (Pure White Background + ZAP Red Accents) -->
  <div class="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white">
    <div class="max-w-4xl mx-auto text-center space-y-7">
      <span class="inline-block px-4 py-1 rounded-full bg-zap-soft text-zap-red font-bold text-xs tracking-widest uppercase">OUR VISION</span>
      <h2 class="text-3xl sm:text-5xl font-bold text-neutral-900 font-serif-jp leading-snug">
        仅靠人工智能，无法打动人心。<br/>
        因此，我们以<span class="text-zap-red">“人工智能 × 人的热情”</span>与您并肩前行。
      </h2>
      <p class="text-neutral-600 text-base sm:text-lg leading-loose">
        ZAP（ZEAL ASPIRATION PARTNER）是一家由充满热情与进取心的伙伴组成的公司，与业主携手迎接挑战。<br class="hidden sm:inline"/>
        我们将先进人工智能的高效优势与每套房源每月 8,000 日元的优惠价格保障、十年民宿运营经验以及贴心人工与电话支持相结合，为日本、柬埔寨、印度尼西亚及全球住宿与资产管理提供支持。
      </p>
    </div>
  </div>
  <!-- 2b. ABOUT ZAP / MAIN BUSINESS / STRENGTHS / ACHIEVEMENTS (content update only) -->
  <div class="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-zap-soft border-y border-red-100" id="zap-about-extra">
    <div class="max-w-6xl mx-auto space-y-14">
      <div class="max-w-4xl mx-auto text-center space-y-5">
        <span class="inline-block px-4 py-1 rounded-full bg-white text-zap-red font-bold text-xs tracking-widest uppercase border border-red-100">关于 ZAP</span>
        <h2 class="text-3xl sm:text-4xl font-bold text-neutral-900 font-serif-jp leading-snug">
          成立于 2017 年，总部位于柬埔寨，为企业提供业务与运营支持。
        </h2>
        <p class="text-neutral-600 text-base sm:text-lg leading-loose">
          ZAP ZEAL ASPIRATION PARTNER ASIA CO.,LTD. 是一家于 2017 年成立的柬埔寨公司，通过可靠且组织完善的团队提供业务解决方案与运营支持。
        </p>
      </div>
      <div class="space-y-6">
        <div class="text-center space-y-2">
          <span class="text-sm font-bold tracking-widest text-zap-red uppercase block">主要业务</span>
          <h3 class="text-2xl sm:text-3xl font-bold text-neutral-900">
            主要业务
          </h3>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">01</span>
            <h4 class="text-lg font-bold text-neutral-900">
              民宿与住宿管理</h4>
            <p class="text-neutral-600 text-sm leading-relaxed">代房东进行民宿与客房的日常运营管理。</p>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Private Accommodation Management
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">02</span>
            <h4 class="text-lg font-bold text-neutral-900">
              预订支持
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Reservation and Booking Support
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">03</span>
            <h4 class="text-lg font-bold text-neutral-900">
              多语言宾客沟通
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Multilingual Guest Communication
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">04</span>
            <h4 class="text-lg font-bold text-neutral-900">
              客户服务与呼叫中心运营
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Customer Service and Call Center Operations
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">05</span>
            <h4 class="text-lg font-bold text-neutral-900">
              翻译与语言支持
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Translation and Language Support
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">06</span>
            <h4 class="text-lg font-bold text-neutral-900">
              电子邮件与沟通管理
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Email and Communication Management
            </p>
          </div>
        </div>
      </div>
      <div class="space-y-6">
        <div class="text-center space-y-2">
          <span class="text-sm font-bold tracking-widest text-zap-red uppercase block">我们的优势</span>
          <h3 class="text-2xl sm:text-3xl font-bold text-neutral-900">
            我们的优势
          </h3>
        </div>
        <div class="bg-white rounded-3xl border border-red-100 shadow-sm p-8 sm:p-10">
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 text-neutral-700 text-base">
            <li class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>经验丰富的专业员工
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>国际客户支持经验
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>多语言沟通能力
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>可靠的运营支持
            </li>
            <li class="flex items-start gap-3 md:col-span-2">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>致力于提升客户满意度
            </li>
          </ul>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div class="bg-zap-red text-white rounded-3xl p-8 sm:p-10 shadow-md text-center space-y-3">
          <p class="text-xs font-bold tracking-widest uppercase text-white/90">
            业绩
          </p>
          <p class="text-4xl sm:text-5xl font-black tracking-tight">
            2017<span class="text-lg font-bold">已成立</span>
          </p>
          <p class="text-white/90 text-sm sm:text-base">
            2017 年在柬埔寨成立。
          </p>
        </div>
        <div class="bg-zap-red text-white rounded-3xl p-8 sm:p-10 shadow-md text-center space-y-3">
          <p class="text-xs font-bold tracking-widest uppercase text-white/90">
            业绩
          </p>
          <p class="text-4xl sm:text-5xl font-black tracking-tight">
            10,000<span class="text-lg font-bold">+ 位宾客支持经验</span>
          </p>
          <p class="text-white/90 text-sm sm:text-base">
            我们拥有支持超过 10,000 位宾客沟通的经验。
          </p>
        </div>
      </div>
    </div>
  </div>
  <!-- 3. FLOWING PHOTO STREAM (Bright Gallery Strip) -->
  <div class="py-6 bg-white overflow-hidden">
    <div class="marquee-track gap-6 px-3">
      <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-tours" href="/zh/service-tours"> <img alt="连接世界的航班" class="w-full h-full object-cover max-w-full" data-photo="airport" src="/img/31fb1a728e.jpg"/> <span class="gallery-label">旅行与旅游</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-japan" href="/zh/service-japan"> <img alt="日本民宿与酒店" class="w-full h-full object-cover max-w-full" data-photo="japan" src="/img/h3.png"/> <span class="gallery-label">日本住宿</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-tours" href="/zh/service-tours"> <img alt="吴哥窟与巴厘岛" class="w-full h-full object-cover max-w-full" data-photo="global" src="/img/bali_cambodia.jpg"/> <span class="gallery-label">巴厘岛与柬埔寨之旅</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-consulting" href="/zh/service-consulting"> <img alt="金边城市风光" class="w-full h-full object-cover max-w-full" data-photo="cambodia" src="/img/a1f208c820.jpg"/> <span class="gallery-label">柬埔寨业务</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="why-foundation" href="/zh/why-foundation"> <img alt="暹粒小学" class="w-full h-full object-cover max-w-full" data-photo="foundation" src="/img/3580cf7ed3.jpg"/> <span class="gallery-label">教育与社区</span> </a>
      <!-- Duplicate for seamless loop -->
      <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-tours" href="/zh/service-tours"> <img alt="连接世界的航班" class="w-full h-full object-cover max-w-full" data-photo="airport" src="/img/31fb1a728e.jpg"/> <span class="gallery-label">旅行与旅游</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-japan" href="/zh/service-japan"> <img alt="日本民宿与酒店" class="w-full h-full object-cover max-w-full" data-photo="japan" src="/img/h3.png"/> <span class="gallery-label">日本住宿</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-tours" href="/zh/service-tours"> <img alt="吴哥窟与巴厘岛" class="w-full h-full object-cover max-w-full" data-photo="global" src="/img/bali_cambodia.jpg"/> <span class="gallery-label">巴厘岛与柬埔寨之旅</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-consulting" href="/zh/service-consulting"> <img alt="金边城市风光" class="w-full h-full object-cover max-w-full" data-photo="cambodia" src="/img/a1f208c820.jpg"/> <span class="gallery-label">柬埔寨业务</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="why-foundation" href="/zh/why-foundation"> <img alt="暹粒小学" class="w-full h-full object-cover max-w-full" data-photo="foundation" src="/img/3580cf7ed3.jpg"/> <span class="gallery-label">教育与社区</span> </a>
    </div>
  </div>
  <!-- 4. FOUR BUSINESS PILLARS (Warm Soft Rose-White Background & Red Accent Cards) -->
  <div class="bg-zap-soft py-24 px-4 sm:px-6 lg:px-8 border-y border-red-100" id="home-services-section">
    <div class="max-w-7xl mx-auto">
      <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span class="text-sm font-bold tracking-widest text-zap-red uppercase block">OUR SERVICES</span>
        <h2 class="text-3xl sm:text-4xl font-bold text-neutral-900">
          四大业务领域
        </h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
        <!-- 01: Japan -->
        <div class="bg-white rounded-2xl overflow-hidden border border-red-100 shadow-sm card-clean flex flex-col justify-between group">
          <div>
            <div class="relative h-64 overflow-hidden">
              <img alt="日本の民泊・ホテル運営代行" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 max-w-full" data-photo="japan" src="/img/h3.png"/> <span class="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-zap-red text-white text-xs font-bold shadow">行业优惠价格保障｜每套房源每月 8,000 日元</span>
            </div>
            <div class="p-8 space-y-3">
              <h3 class="text-2xl font-bold text-neutral-900">
                日本民宿与酒店托管
              </h3>
              <p class="text-neutral-600 text-base leading-relaxed">
                人工智能与专业人员全天候管理房源，并提供电话支持，每套房源每月仅 8,000 日元。服务涵盖 Airbnb、Booking.com 及日本预订平台，助力提升推广与营收表现。
              </p>
            </div>
          </div>
          <div class="px-8 pb-8">
            <a class="nav-trigger w-full py-4 px-6 rounded-xl font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white transition-colors flex items-center justify-between" data-nav="service-japan" href="/zh/service-japan"> <span>了解日本民宿托管</span> <span>→</span> </a>
          </div>
        </div>
        <!-- 02: Global -->
        <div class="bg-white rounded-2xl overflow-hidden border border-red-100 shadow-sm card-clean flex flex-col justify-between group">
          <div>
            <div class="relative h-64 overflow-hidden">
              <img alt="世界の民泊運営代行" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 max-w-full" data-photo="global" src="/img/bali_cambodia.jpg"/> <span class="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-zap-red text-white text-xs font-bold shadow">SERVICE 02</span>
            </div>
            <div class="p-8 space-y-3">
              <h3 class="text-2xl font-bold text-neutral-900">
                全球民宿托管
              </h3>
              <p class="text-neutral-600 text-base leading-relaxed">
                依托我们在柬埔寨和印度尼西亚的当地运营经验，为全球住宿业务提供全天候、多语言的线上支持。
              </p>
            </div>
          </div>
          <div class="px-8 pb-8">
            <a class="nav-trigger w-full py-4 px-6 rounded-xl font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white transition-colors flex items-center justify-between" data-nav="service-global" href="/zh/service-global"> <span>了解全球民宿托管</span> <span>→</span> </a>
          </div>
        </div>
        <!-- 03: Consulting -->
        <div class="bg-white rounded-2xl overflow-hidden border border-red-100 shadow-sm card-clean flex flex-col justify-between group">
          <div>
            <div class="relative h-64 overflow-hidden">
              <img alt="カンボジア資産形成・運用コンサルティング" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 max-w-full" data-photo="cambodia" src="/img/a1f208c820.jpg"/> <span class="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-zap-red text-white text-xs font-bold shadow">SERVICE 03</span>
            </div>
            <div class="p-8 space-y-3">
              <h3 class="text-2xl font-bold text-neutral-900">
                柬埔寨咨询
              </h3>
              <p class="text-neutral-600 text-base leading-relaxed">
                凭借十年的当地人脉，我们提供柬埔寨资产规划、房产与民宿运营建议，以及商务出行和实地考察支持。
              </p>
            </div>
          </div>
          <div class="px-8 pb-8">
            <a class="nav-trigger w-full py-4 px-6 rounded-xl font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white transition-colors flex items-center justify-between" data-nav="service-consulting" href="/zh/service-consulting"> <span>了解柬埔寨资产规划与投资</span> <span>→</span> </a>
          </div>
        </div>
        <!-- 04: ZAP Tours -->
        <div class="bg-white rounded-2xl overflow-hidden border border-red-100 shadow-sm card-clean flex flex-col justify-between group">
          <div>
            <div class="relative h-64 overflow-hidden">
              <img alt="ZAP Tours" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 max-w-full" data-photo="airport" src="/img/31fb1a728e.jpg"/> <span class="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-zap-red text-white text-xs font-bold shadow">SERVICE 04</span>
            </div>
            <div class="p-8 space-y-3">
              <h3 class="text-2xl font-bold text-neutral-900">
                ZAP Tours
              </h3>
              <p class="text-neutral-600 text-base leading-relaxed">
                从柬埔寨暹粒等地的国内行程安排，到印度尼西亚巴厘岛之旅，为您提供旅行灵感与咨询。
              </p>
            </div>
          </div>
          <div class="px-8 pb-8">
            <a class="nav-trigger w-full py-4 px-6 rounded-xl font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white transition-colors flex items-center justify-between" data-nav="service-tours" href="/zh/service-tours"> <span>查看 ZAP 旅游详情</span> <span>→</span> </a>
          </div>
        </div>
      </div>
      <div class="mt-10 text-center">
        <a class="nav-trigger inline-flex items-center gap-2 rounded-full bg-zap-red px-7 py-4 font-bold text-white shadow-sm transition-colors hover:bg-zap-crimson" data-nav="service-information" href="/zh/service-information">了解我们的服务<span aria-hidden="true">→</span> </a>
      </div>
    </div>
  </div>
  <!-- 5. ZAP FOUNDATION STORY (Bright White Section) -->
  <div class="bg-white py-24 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div class="lg:col-span-6 rounded-2xl overflow-hidden shadow-lg border-4 border-zap-soft">
        <img alt="ZAP Foundation" class="w-full h-80 sm:h-96 object-cover max-w-full" data-photo="foundation" src="/img/3580cf7ed3.jpg"/>
      </div>
      <div class="lg:col-span-6 space-y-6">
        <span class="inline-block px-4 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold tracking-widest uppercase">ZAP FOUNDATION</span>
        <h2 class="text-3xl sm:text-4xl font-bold text-neutral-900 font-serif-jp leading-snug">
          为孩子提供教育，为成年人创造就业。<br/>
          让资金留在当地，共创未来。
        </h2>
        <p class="text-neutral-600 text-base leading-loose">
          为什么我们比任何人都更拼命工作？因为我们要守护销售额背后的“生命、教育与就业”。在旅游业受到重创的暹粒，我们亲自创造就业机会，并通过向当地小学捐赠电脑等方式持续回馈下一代。作为教育活动的一环，我们还与 YouArt Academy 和 YouArt Foundation 合作，从地方层面支持孩子们的学习与成长。
        </p>
        <div class="bg-zap-soft border border-red-100 rounded-2xl p-6 space-y-2">
          <p class="text-sm font-bold text-zap-red tracking-wider">
            教育合作伙伴：YouArt
          </p>
          <p class="text-sm text-neutral-600 leading-relaxed">
            作为教育活动的一部分，ZAP 与 YouArt Academy 及 YouArt Foundation 合作，支持当地社区儿童的学习与成长。
          </p>
        </div>
        <div class="pt-2 flex flex-wrap gap-4">
          <a class="nav-trigger px-7 py-4 rounded-full font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white shadow-sm transition-colors" data-nav="why-foundation" href="/zh/why-foundation">阅读 CEO 寄语与理念 →</a> <a class="open-contact-trigger px-7 py-4 rounded-full font-bold text-sm border-2 border-zap-red text-zap-red hover:bg-zap-soft transition-colors" href="/zh/contact">与 ZAP 合作（免费咨询）</a>
        </div>
      </div>
    </div>
  </div>
</section>
`;
