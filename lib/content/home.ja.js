export default `<section class="page-view" id="view-home">
  <!-- 1. BRIGHT DAYLIGHT HERO REEL (Zero Black Overlay — White & ZAP Red Theme) -->
  <div class="relative min-h-[580px] sm:min-h-[650px] flex flex-col justify-between overflow-hidden bg-zap-soft">
    <!-- Bright Un-darkened Cinematic Photo Slides -->
    <div class="absolute inset-0 z-0">
      <div class="cinema-slide active absolute inset-0" data-slide="0">
        <video aria-label="世界を繋ぐ空の旅" class="w-full h-full object-cover max-w-full" autoplay loop muted playsinline poster="/img/31fb1a728e.jpg" preload="metadata"><source src="/Video/homepage1.mp4" type="video/mp4"/></video>
      </div>
      <div class="cinema-slide absolute inset-0" data-slide="1">
        <video aria-label="日本の宿と民泊" class="w-full h-full object-cover max-w-full" autoplay loop muted playsinline poster="/img/h3.png" preload="metadata"><source src="/Video/homepage2.mp4" type="video/mp4"/></video>
      </div>
      <div class="cinema-slide absolute inset-0" data-slide="2">
        <img alt="アンコールワットとバリ島" class="w-full h-full object-cover animate-kenburns max-w-full" data-photo="global" src="/img/h1.png"/>
      </div>
      <div class="cinema-slide absolute inset-0" data-slide="3">
        <video aria-label="カンボジア・プノンペン資産形成" class="w-full h-full object-cover max-w-full" autoplay loop muted playsinline poster="/img/a1f208c820.jpg" preload="metadata"><source src="/Video/homepage3.mp4" type="video/mp4"/></video>
      </div>
      <div class="cinema-slide absolute inset-0" data-slide="4">
        <video aria-label="カンボジアの教育と雇用" class="w-full h-full object-cover max-w-full" autoplay loop muted playsinline poster="/img/3580cf7ed3.jpg" preload="metadata"><source src="/Video/homepage4.mp4" type="video/mp4"/></video>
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
          情熱が繋がれば、<br/>
          <span class="text-zap-red">世界の旅と未来</span>は<br/>
          もっと面白くなる。
        </h1>
        <p class="text-neutral-700 text-base sm:text-xl leading-relaxed font-medium" id="hero-dynamic-desc">
          日本・カンボジア・インドネシアを結び、AIの合理性と10年の情熱で、あなたと共に走るパートナー。
        </p>
        <div class="pt-2 flex flex-wrap gap-4">
          <button class="px-8 py-4 rounded-full font-bold text-base bg-zap-red hover:bg-zap-crimson text-white shadow-md transition-all" id="hero-scroll-services" type="button">
            4つの事業領域を見る
          </button>
          <a class="nav-trigger px-8 py-4 rounded-full font-bold text-base bg-white hover:bg-zap-soft text-zap-red border-2 border-zap-red shadow-sm transition-all" data-nav="why-foundation" href="/ja/why-foundation">なぜZAPが選ばれるのか</a>
        </div>
      </div>
    </div>
    <!-- ZAP Red Chapter Selector Bar -->
    <div class="relative z-10 bg-zap-red text-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2">
          <button class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-white text-zap-red shadow-sm transition-all" data-chapter="0" type="button">
            はじまり
          </button>
          <button class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:bg-white/20 transition-all" data-chapter="1" type="button">
            日本の宿
          </button>
          <button class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:bg-white/20 transition-all" data-chapter="2" type="button">
            世界の旅
          </button>
          <button class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:bg-white/20 transition-all" data-chapter="3" type="button">
            資産形成
          </button>
          <button class="chapter-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:bg-white/20 transition-all" data-chapter="4" type="button">
            教育と雇用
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
        AIだけでは、人の心は動かせない。<br/>
        だから私たちは<span class="text-zap-red">「AI × 人の情熱」</span>で伴走する。
      </h2>
      <p class="text-neutral-600 text-base sm:text-lg leading-loose">
        ZAP（ZEAL ASPIRATION PARTNER）は、情熱と向上心を持った仲間が集まり、オーナー様とタッグを組んで共に挑戦するパートナー企業です。<br class="hidden sm:inline"/>
        最先端AIの活用による「業界最安値保証（1物件 月額8,000円）の合理性」に、民泊運営10年の経験と「誰よりも熱く親身な人の目・電話対応」を掛け合わせ、日本・カンボジア・インドネシア、そして世界中の宿泊施設と資産運用を支えています。
      </p>
    </div>
  </div>
  <!-- 2b. ABOUT ZAP / MAIN BUSINESS / STRENGTHS / ACHIEVEMENTS (content update only) -->
  <div class="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-zap-soft border-y border-red-100" id="zap-about-extra">
    <div class="max-w-6xl mx-auto space-y-14">
      <div class="max-w-4xl mx-auto text-center space-y-5">
        <span class="inline-block px-4 py-1 rounded-full bg-white text-zap-red font-bold text-xs tracking-widest uppercase border border-red-100">ABOUT ZAP</span>
        <h2 class="text-3xl sm:text-4xl font-bold text-neutral-900 font-serif-jp leading-snug">
          2017年設立。カンボジアを拠点に、ビジネスと運営を支えるパートナー企業です。
        </h2>
        <p class="text-neutral-600 text-base sm:text-lg leading-loose">
          ZAP ZEAL ASPIRATION PARTNER ASIA CO.,LTD. は、2017年に設立されたカンボジアの企業です。ビジネスサポートソリューションと運営支援を提供し、確かな体制でお客様の事業を支えています。
        </p>
      </div>
      <div class="space-y-6">
        <div class="text-center space-y-2">
          <span class="text-sm font-bold tracking-widest text-zap-red uppercase block">MAIN BUSINESS</span>
          <h3 class="text-2xl sm:text-3xl font-bold text-neutral-900">
            主な事業内容
          </h3>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">01</span>
            <h4 class="text-lg font-bold text-neutral-900">
              民泊・宿泊施設の運営管理
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Private Accommodation Management
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">02</span>
            <h4 class="text-lg font-bold text-neutral-900">
              予約・ブッキング対応
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Reservation and Booking Support
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">03</span>
            <h4 class="text-lg font-bold text-neutral-900">
              多言語ゲスト対応
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Multilingual Guest Communication
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">04</span>
            <h4 class="text-lg font-bold text-neutral-900">
              カスタマーサービス・コールセンター運営
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Customer Service and Call Center Operations
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">05</span>
            <h4 class="text-lg font-bold text-neutral-900">
              翻訳・言語サポート
            </h4>
            <p class="text-neutral-600 text-sm leading-relaxed">
              Translation and Language Support
            </p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-red-100 shadow-sm space-y-2 card-clean">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-extrabold">06</span>
            <h4 class="text-lg font-bold text-neutral-900">
              メール・コミュニケーション管理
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
            ZAPの強み
          </h3>
        </div>
        <div class="bg-white rounded-3xl border border-red-100 shadow-sm p-8 sm:p-10">
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 text-neutral-700 text-base">
            <li class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>経験豊富でプロフェッショナルな社員
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>国際的なカスタマーサポート経験
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>多言語コミュニケーション対応力
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>信頼できる運営サポート体制
            </li>
            <li class="flex items-start gap-3 md:col-span-2">
              <span class="mt-1.5 w-2 h-2 rounded-full bg-zap-red shrink-0"></span>お客様の満足への真剣なコミットメント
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
            2017<span class="text-lg font-bold">年設立</span>
          </p>
          <p class="text-white/90 text-sm sm:text-base">
            2017年にカンボジアで設立されました。
          </p>
        </div>
        <div class="bg-zap-red text-white rounded-3xl p-8 sm:p-10 shadow-md text-center space-y-3">
          <p class="text-xs font-bold tracking-widest uppercase text-white/90">
            ACHIEVEMENT
          </p>
          <p class="text-4xl sm:text-5xl font-black tracking-tight">
            10,000<span class="text-lg font-bold">+ ゲスト</span>
          </p>
          <p class="text-white/90 text-sm sm:text-base">
            10,000人以上のゲストとのコミュニケーションをサポートしてきた経験があります。
          </p>
        </div>
      </div>
    </div>
  </div>
  <!-- 3. FLOWING PHOTO STREAM (Bright Gallery Strip) -->
  <div class="py-6 bg-white overflow-hidden">
    <div class="marquee-track gap-6 px-3">
      <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-tours" href="/ja/service-tours"> <img alt="世界を繋ぐフライト" class="w-full h-full object-cover max-w-full" data-photo="airport" src="/img/31fb1a728e.jpg"/> <span class="gallery-label">旅行・ツアー</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-japan" href="/ja/service-japan"> <img alt="日本の民泊・ホテル" class="w-full h-full object-cover max-w-full" data-photo="japan" src="/img/h3.png"/> <span class="gallery-label">日本の宿泊運営</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-tours" href="/ja/service-tours"> <img alt="アンコールワットとバリ島" class="w-full h-full object-cover max-w-full" data-photo="global" src="/img/bali_cambodia.jpg"/> <span class="gallery-label">バリ島・カンボジアの旅</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-consulting" href="/ja/service-consulting"> <img alt="プノンペンの街並み" class="w-full h-full object-cover max-w-full" data-photo="cambodia" src="/img/a1f208c820.jpg"/> <span class="gallery-label">カンボジアの事業</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="why-foundation" href="/ja/why-foundation"> <img alt="シェムリアップの小学校" class="w-full h-full object-cover max-w-full" data-photo="foundation" src="/img/3580cf7ed3.jpg"/> <span class="gallery-label">教育・地域支援</span> </a>
      <!-- Duplicate for seamless loop -->
      <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-tours" href="/ja/service-tours"> <img alt="世界を繋ぐフライト" class="w-full h-full object-cover max-w-full" data-photo="airport" src="/img/31fb1a728e.jpg"/> <span class="gallery-label">旅行・ツアー</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-japan" href="/ja/service-japan"> <img alt="日本の民泊・ホテル" class="w-full h-full object-cover max-w-full" data-photo="japan" src="/img/h3.png"/> <span class="gallery-label">日本の宿泊運営</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-tours" href="/ja/service-tours"> <img alt="アンコールワットとバリ島" class="w-full h-full object-cover max-w-full" data-photo="global" src="/img/bali_cambodia.jpg"/> <span class="gallery-label">バリ島・カンボジアの旅</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="service-consulting" href="/ja/service-consulting"> <img alt="プノンペンの街並み" class="w-full h-full object-cover max-w-full" data-photo="cambodia" src="/img/a1f208c820.jpg"/> <span class="gallery-label">カンボジアの事業</span> </a> <a class="nav-trigger gallery-link w-80 sm:w-96 h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border border-red-100" data-nav="why-foundation" href="/ja/why-foundation"> <img alt="シェムリアップの小学校" class="w-full h-full object-cover max-w-full" data-photo="foundation" src="/img/3580cf7ed3.jpg"/> <span class="gallery-label">教育・地域支援</span> </a>
    </div>
  </div>
  <!-- 4. FOUR BUSINESS PILLARS (Warm Soft Rose-White Background & Red Accent Cards) -->
  <div class="bg-zap-soft py-24 px-4 sm:px-6 lg:px-8 border-y border-red-100" id="home-services-section">
    <div class="max-w-7xl mx-auto">
      <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span class="text-sm font-bold tracking-widest text-zap-red uppercase block">OUR SERVICES</span>
        <h2 class="text-3xl sm:text-4xl font-bold text-neutral-900">
          4つの事業領域
        </h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
        <!-- 01: Japan -->
        <div class="bg-white rounded-2xl overflow-hidden border border-red-100 shadow-sm card-clean flex flex-col justify-between group">
          <div>
            <div class="relative h-64 overflow-hidden">
              <img alt="日本の民泊・ホテル運営代行" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 max-w-full" data-photo="japan" src="/img/h3.png"/> <span class="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-zap-red text-white text-xs font-bold shadow">業界最安値保証｜1物件 月額8,000円</span>
            </div>
            <div class="p-8 space-y-3">
              <h3 class="text-2xl font-bold text-neutral-900">
                日本の民泊・ホテル運営代行
              </h3>
              <p class="text-neutral-600 text-base leading-relaxed">
                AI＋人の目で24時間しっかり管理し、電話対応まで対応して1物件あたり月額8,000円の業界最安値を保証。Airbnb・Booking.comはもちろん日本の予約サイトにも対応し、圧倒的な集客・売上実績をつくります。
              </p>
            </div>
          </div>
          <div class="px-8 pb-8">
            <a class="nav-trigger w-full py-4 px-6 rounded-xl font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white transition-colors flex items-center justify-between" data-nav="service-japan" href="/ja/service-japan"> <span>日本の民泊運営代行を詳しく見る</span> <span>→</span> </a>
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
                世界の民泊運営代行
              </h3>
              <p class="text-neutral-600 text-base leading-relaxed">
                カンボジア・インドネシアでの現地運営実績を活かし、世界中の宿泊施設をオンライン・多言語で24時間サポートします。
              </p>
            </div>
          </div>
          <div class="px-8 pb-8">
            <a class="nav-trigger w-full py-4 px-6 rounded-xl font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white transition-colors flex items-center justify-between" data-nav="service-global" href="/ja/service-global"> <span>世界の民泊運営代行を詳しく見る</span> <span>→</span> </a>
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
                カンボジア資産形成・運用
              </h3>
              <p class="text-neutral-600 text-base leading-relaxed">
                現地10年のネットワークを活かし、カンボジアでの資産形成・不動産や民泊の運用アドバイス、海外出張や視察をサポートします。
              </p>
            </div>
          </div>
          <div class="px-8 pb-8">
            <a class="nav-trigger w-full py-4 px-6 rounded-xl font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white transition-colors flex items-center justify-between" data-nav="service-consulting" href="/ja/service-consulting"> <span>カンボジア資産形成・運用を詳しく見る</span> <span>→</span> </a>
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
                シェムリアップをはじめとするカンボジア国内旅行の手配から、自社管理物件のあるインドネシア・バリ島への海外ツアーまで展開しています。
              </p>
            </div>
          </div>
          <div class="px-8 pb-8">
            <a class="nav-trigger w-full py-4 px-6 rounded-xl font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white transition-colors flex items-center justify-between" data-nav="service-tours" href="/ja/service-tours"> <span>ZAP Toursの詳細を見る</span> <span>→</span> </a>
          </div>
        </div>
      </div>
      <div class="mt-10 text-center">
        <a class="nav-trigger inline-flex items-center gap-2 rounded-full bg-zap-red px-7 py-4 font-bold text-white shadow-sm transition-colors hover:bg-zap-crimson" data-nav="service-information" href="/ja/service-information">サービス内容を詳しく見る<span aria-hidden="true">→</span> </a>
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
          子どもに教育、大人に雇用。<br/>
          現地でお金を回し、未来を創る。
        </h2>
        <p class="text-neutral-600 text-base leading-loose">
          なぜ私たちが誰よりも熱く働くのか。それは売上の先にある「命と教育、そして雇用」を守るためです。観光産業が傷ついたシェムリアップで自ら雇用を生み出し、地元の小学校へパソコンを寄贈するなど、次世代への還元を続けています。また教育活動の一環として、YouArt AcademyおよびYouArt Foundationと連携し、子どもたちの学びと成長を地域からサポートしています。
        </p>
        <div class="bg-zap-soft border border-red-100 rounded-2xl p-6 space-y-2">
          <p class="text-sm font-bold text-zap-red tracking-wider">
            教育パートナー：YouArt
          </p>
          <p class="text-sm text-neutral-600 leading-relaxed">
            ZAPは教育活動の一環として、YouArt AcademyおよびYouArt Foundationと連携し、子どもたちの学びと成長を地域からサポートしています。
          </p>
        </div>
        <div class="pt-2 flex flex-wrap gap-4">
          <a class="nav-trigger px-7 py-4 rounded-full font-bold text-sm bg-zap-red hover:bg-zap-crimson text-white shadow-sm transition-colors" data-nav="why-foundation" href="/ja/why-foundation">代表メッセージ・理念を読む →</a> <a class="open-contact-trigger px-7 py-4 rounded-full font-bold text-sm border-2 border-zap-red text-zap-red hover:bg-zap-soft transition-colors" href="/ja/contact">ZAPとタッグを組む（無料相談）</a>
        </div>
      </div>
    </div>
  </div>
</section>
`;
