export default `<section class="page-view bg-white" id="view-service-tours">
  <div class="bg-zap-soft border-b border-red-100 py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div class="lg:col-span-7 space-y-4">
        <h1 class="text-3xl sm:text-5xl font-bold font-serif-jp text-neutral-900 leading-tight">
          ZAP Tours
        </h1>
        <p class="text-neutral-600 text-base sm:text-lg leading-relaxed pt-1">
          探索日本、印度尼西亚和柬埔寨的旅行灵感。请联系我们确认详情及是否能够安排。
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
        选择国家，浏览旅游项目
      </h2>
      <div aria-label="ツアーの国を選択" class="grid grid-cols-1 sm:grid-cols-3 gap-3" role="group">
        <a class="nav-trigger tour-country-btn rounded-2xl border-2 border-red-100 bg-white px-5 py-4 text-left font-bold text-neutral-700 transition hover:border-zap-red hover:bg-zap-soft hover:shadow-md" data-nav="tour-japan" href="/zh/tour-japan">🇯🇵 日本</a> <a class="nav-trigger tour-country-btn rounded-2xl border-2 border-red-100 bg-white px-5 py-4 text-left font-bold text-neutral-700 transition hover:border-zap-red hover:bg-zap-soft hover:shadow-md" data-nav="tour-indonesia" href="/zh/tour-indonesia">🇮🇩 印度尼西亚</a> <a class="nav-trigger tour-country-btn rounded-2xl border-2 border-red-100 bg-white px-5 py-4 text-left font-bold text-neutral-700 transition hover:border-zap-red hover:bg-zap-soft hover:shadow-md" data-nav="tour-cambodia" href="/zh/tour-cambodia">🇰🇭 柬埔寨</a>
      </div>
      <p class="text-sm text-neutral-600">
        选择一个国家，查看当地旅游项目。
      </p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7" id="tour-card-grid">
    </div>
  </div>
  <section class="mt-12" id="zap-recommended-tour-packages">
    <div class="mb-5">
      <h2 class="text-2xl font-extrabold text-neutral-900">
        更多建议旅游套餐
      </h2>
      <p class="text-neutral-600 mt-2">
        以下为新增建议，并不代表 ZAP 已确认运营或接受预订。
      </p>
    </div>
    <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="cambodia-suggested-0">
        <div class="bg-zap-soft">
          <img alt="Phnom Penh City Tour" class="w-full h-72 object-contain" loading="lazy" src="/img/41bb139a9f.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="zh" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">柬埔寨 • 金边</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              金边城市之旅
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              游览皇宫周边、河滨区、博物馆及当地市场的城市体验。
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">主要景点：</strong>皇宫周边、河滨区、博物馆及市场
              </p>
              <p>
                <strong class="text-neutral-800">预计时长：</strong>待确认
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">预订前请确认</strong>
              <p>
                部分行程目前可以预订，其他行程为旅行灵感参考。请先联系我们，确认您所选日期是否可以安排。
              </p>
              <p>
                <strong style="color:#262626">价格：请联系我们获取专属报价</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  出行日期及参加人数
                </li>
                <li>
                  集合地点及是否提供接送
                </li>
                <li>
                  所需语言及导游安排
                </li>
                <li>
                  费用包含项目：交通、门票、餐食等
                </li>
                <li>
                  取消及更改政策
                </li>
              </ul>
              <p style="margin-top:.5rem">
                欢迎通过 WhatsApp 联系 ZAP，咨询档期与报价。
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                查看详情
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/zh/contact">咨询预订</a>
            </div>
          </div>
        </div>
      </article>
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="cambodia-suggested-1">
        <div class="bg-zap-soft">
          <img alt="Koh Rong Island Tour" class="w-full h-72 object-contain" loading="lazy" src="/img/3e7973148f.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="zh" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">柬埔寨 • 高龙岛</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              高龙岛之旅
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              享受白色沙滩、海岛自然风光及休闲时光。
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">主要景点：</strong>高龙岛、海滩及岛上观景点
              </p>
              <p>
                <strong class="text-neutral-800">预计时长：</strong>待确认
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">预订前请确认</strong>
              <p>
                部分行程目前可以预订，其他行程为旅行灵感参考。请先联系我们，确认您所选日期是否可以安排。
              </p>
              <p>
                <strong style="color:#262626">价格：请联系我们获取专属报价</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  出行日期及参加人数
                </li>
                <li>
                  集合地点及是否提供接送
                </li>
                <li>
                  所需语言及导游安排
                </li>
                <li>
                  费用包含项目：交通、门票、餐食等
                </li>
                <li>
                  取消及更改政策
                </li>
              </ul>
              <p style="margin-top:.5rem">
                欢迎通过 WhatsApp 联系 ZAP，咨询档期与报价。
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                查看详情
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/zh/contact">咨询预订</a>
            </div>
          </div>
        </div>
      </article>
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="indonesia-suggested-2">
        <div class="bg-zap-soft">
          <img alt="Mount Batur Sunrise Tour" class="w-full h-72 object-contain" loading="lazy" src="/img/1c166fea83.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="zh" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">印度尼西亚 • 巴杜尔火山</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              巴杜尔火山日出之旅
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              清晨出发，欣赏火山日出与山间景色。
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">主要景点：</strong>巴杜尔火山及日出观景点
              </p>
              <p>
                <strong class="text-neutral-800">预计时长：</strong>待确认
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">预订前请确认</strong>
              <p>
                部分行程目前可以预订，其他行程为旅行灵感参考。请先联系我们，确认您所选日期是否可以安排。
              </p>
              <p>
                <strong style="color:#262626">价格：请联系我们获取专属报价</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  出行日期及参加人数
                </li>
                <li>
                  集合地点及是否提供接送
                </li>
                <li>
                  所需语言及导游安排
                </li>
                <li>
                  费用包含项目：交通、门票、餐食等
                </li>
                <li>
                  取消及更改政策
                </li>
              </ul>
              <p style="margin-top:.5rem">
                欢迎通过 WhatsApp 联系 ZAP，咨询档期与报价。
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                查看详情
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/zh/contact">咨询预订</a>
            </div>
          </div>
        </div>
      </article>
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="japan-suggested-3">
        <div class="bg-zap-soft">
          <img alt="Osaka Food &amp; City Tour" class="w-full h-72 object-contain" loading="lazy" src="/img/Japan_Tours/Osaka_Food_City_Tour/osaka-food-city.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="zh" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">日本 • 大阪</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              大阪美食与城市之旅
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              体验大阪美食文化、购物及城市漫步。
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">主要景点：</strong>道顿堀、难波及当地市场
              </p>
              <p>
                <strong class="text-neutral-800">预计时长：</strong>待确认
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">预订前请确认</strong>
              <p>
                部分行程目前可以预订，其他行程为旅行灵感参考。请先联系我们，确认您所选日期是否可以安排。
              </p>
              <p>
                <strong style="color:#262626">价格：请联系我们获取专属报价</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  出行日期及参加人数
                </li>
                <li>
                  集合地点及是否提供接送
                </li>
                <li>
                  所需语言及导游安排
                </li>
                <li>
                  费用包含项目：交通、门票、餐食等
                </li>
                <li>
                  取消及更改政策
                </li>
              </ul>
              <p style="margin-top:.5rem">
                欢迎通过 WhatsApp 联系 ZAP，咨询档期与报价。
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                查看详情
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/zh/contact">咨询预订</a>
            </div>
          </div>
        </div>
      </article>
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="japan-suggested-4">
        <div class="bg-zap-soft">
          <img alt="Nara Day Trip" class="w-full h-72 object-contain" loading="lazy" src="/img/Japan_Tours/Nara_Day_Trip/nara-day-trip.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="zh" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">日本 • 奈良</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              奈良一日游
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              参观奈良公园的鹿群、寺庙及历史街区。
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">主要景点：</strong>奈良公园、东大寺及奈良町
              </p>
              <p>
                <strong class="text-neutral-800">预计时长：</strong>待确认
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">预订前请确认</strong>
              <p>
                部分行程目前可以预订，其他行程为旅行灵感参考。请先联系我们，确认您所选日期是否可以安排。
              </p>
              <p>
                <strong style="color:#262626">价格：请联系我们获取专属报价</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  出行日期及参加人数
                </li>
                <li>
                  集合地点及是否提供接送
                </li>
                <li>
                  所需语言及导游安排
                </li>
                <li>
                  费用包含项目：交通、门票、餐食等
                </li>
                <li>
                  取消及更改政策
                </li>
              </ul>
              <p style="margin-top:.5rem">
                欢迎通过 WhatsApp 联系 ZAP，咨询档期与报价。
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                查看详情
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/zh/contact">咨询预订</a>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</section>
`;
