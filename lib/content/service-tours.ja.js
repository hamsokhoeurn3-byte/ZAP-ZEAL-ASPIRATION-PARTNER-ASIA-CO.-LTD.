export default `<section class="page-view bg-white" id="view-service-tours">
  <div class="bg-zap-soft border-b border-red-100 py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div class="lg:col-span-7 space-y-4">
        <h1 class="text-3xl sm:text-5xl font-bold font-serif-jp text-neutral-900 leading-tight">
          ZAP Tours
        </h1>
        <p class="text-neutral-600 text-base sm:text-lg leading-relaxed pt-1">
          日本、インドネシア、カンボジアの旅のアイデアをご紹介します。内容や手配については、お問い合わせのうえご確認ください。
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
        国を選んでツアーを見る
      </h2>
      <div aria-label="ツアーの国を選択" class="grid grid-cols-1 sm:grid-cols-3 gap-3" role="group">
        <a class="nav-trigger tour-country-btn rounded-2xl border-2 border-red-100 bg-white px-5 py-4 text-left font-bold text-neutral-700 transition hover:border-zap-red hover:bg-zap-soft hover:shadow-md" data-nav="tour-japan" href="/ja/tour-japan">🇯🇵 日本</a> <a class="nav-trigger tour-country-btn rounded-2xl border-2 border-red-100 bg-white px-5 py-4 text-left font-bold text-neutral-700 transition hover:border-zap-red hover:bg-zap-soft hover:shadow-md" data-nav="tour-indonesia" href="/ja/tour-indonesia">🇮🇩 インドネシア</a> <a class="nav-trigger tour-country-btn rounded-2xl border-2 border-red-100 bg-white px-5 py-4 text-left font-bold text-neutral-700 transition hover:border-zap-red hover:bg-zap-soft hover:shadow-md" data-nav="tour-cambodia" href="/ja/tour-cambodia">🇰🇭 カンボジア</a>
      </div>
      <p class="text-sm text-neutral-600">
        国を選ぶと、その国のツアー一覧が開きます。
      </p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7" id="tour-card-grid">
    </div>
  </div>
  <section class="mt-12" id="zap-recommended-tour-packages">
    <div class="mb-5">
      <h2 class="text-2xl font-extrabold text-neutral-900">
        追加ツアー企画案
      </h2>
      <p class="text-neutral-600 mt-2">
        以下は追加候補です。現在の予約受付や催行を保証するものではありません。
      </p>
    </div>
    <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="cambodia-suggested-0">
        <div class="bg-zap-soft">
          <img alt="Phnom Penh City Tour" class="w-full h-72 object-contain" loading="lazy" src="/img/41bb139a9f.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="ja" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">カンボジア • プノンペン</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              プノンペン市内ツアー
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              王宮周辺、リバーサイド、博物館やローカルマーケットを巡る都市観光のアイデア。
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">主な見どころ：</strong>王宮周辺、リバーサイド、博物館、マーケット
              </p>
              <p>
                <strong class="text-neutral-800">所要時間の目安：</strong>要確認
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">ご予約前にご確認ください</strong>
              <p>
                ツアーの一部は予約を受け付けています。その他は旅行プランの参考例です。ご希望の日程で手配可能か、事前にお問い合わせください。
              </p>
              <p>
                <strong style="color:#262626">料金：お問い合わせ後に個別お見積もり</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  希望日・参加人数
                </li>
                <li>
                  集合場所・送迎の可否
                </li>
                <li>
                  対応言語・ガイドの有無
                </li>
                <li>
                  交通・入場料・食事などの含有内容
                </li>
                <li>
                  キャンセル・変更条件
                </li>
              </ul>
              <p style="margin-top:.5rem">
                WhatsAppで空き状況・お見積もりをご相談ください。
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                詳細を見る
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/ja/contact">予約について問い合わせる</a>
            </div>
          </div>
        </div>
      </article>
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="cambodia-suggested-1">
        <div class="bg-zap-soft">
          <img alt="Koh Rong Island Tour" class="w-full h-72 object-contain" loading="lazy" src="/img/3e7973148f.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="ja" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">カンボジア • コー・ロン島</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              コー・ロン島ツアー
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              白い砂浜、島の自然、ビーチでのリラックスを楽しむ旅のアイデア。
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">主な見どころ：</strong>コー・ロン島、ビーチ、島内スポット
              </p>
              <p>
                <strong class="text-neutral-800">所要時間の目安：</strong>要確認
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">ご予約前にご確認ください</strong>
              <p>
                ツアーの一部は予約を受け付けています。その他は旅行プランの参考例です。ご希望の日程で手配可能か、事前にお問い合わせください。
              </p>
              <p>
                <strong style="color:#262626">料金：お問い合わせ後に個別お見積もり</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  希望日・参加人数
                </li>
                <li>
                  集合場所・送迎の可否
                </li>
                <li>
                  対応言語・ガイドの有無
                </li>
                <li>
                  交通・入場料・食事などの含有内容
                </li>
                <li>
                  キャンセル・変更条件
                </li>
              </ul>
              <p style="margin-top:.5rem">
                WhatsAppで空き状況・お見積もりをご相談ください。
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                詳細を見る
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/ja/contact">予約について問い合わせる</a>
            </div>
          </div>
        </div>
      </article>
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="indonesia-suggested-2">
        <div class="bg-zap-soft">
          <img alt="Mount Batur Sunrise Tour" class="w-full h-72 object-contain" loading="lazy" src="/img/1c166fea83.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="ja" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">インドネシア • バトゥール山</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              バトゥール山サンライズツアー
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              早朝の出発で火山の朝日と山の景色を楽しむ旅のアイデア。
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">主な見どころ：</strong>バトゥール山、展望スポット
              </p>
              <p>
                <strong class="text-neutral-800">所要時間の目安：</strong>要確認
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">ご予約前にご確認ください</strong>
              <p>
                ツアーの一部は予約を受け付けています。その他は旅行プランの参考例です。ご希望の日程で手配可能か、事前にお問い合わせください。
              </p>
              <p>
                <strong style="color:#262626">料金：お問い合わせ後に個別お見積もり</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  希望日・参加人数
                </li>
                <li>
                  集合場所・送迎の可否
                </li>
                <li>
                  対応言語・ガイドの有無
                </li>
                <li>
                  交通・入場料・食事などの含有内容
                </li>
                <li>
                  キャンセル・変更条件
                </li>
              </ul>
              <p style="margin-top:.5rem">
                WhatsAppで空き状況・お見積もりをご相談ください。
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                詳細を見る
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/ja/contact">予約について問い合わせる</a>
            </div>
          </div>
        </div>
      </article>
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="japan-suggested-3">
        <div class="bg-zap-soft">
          <img alt="Osaka Food &amp; City Tour" class="w-full h-72 object-contain" loading="lazy" src="/img/Japan_Tours/Osaka_Food_City_Tour/osaka-food-city.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="ja" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">日本 • 大阪</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              大阪グルメ＆シティツアー
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              食文化、ショッピング、街歩きを楽しむ大阪観光のアイデア。
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">主な見どころ：</strong>道頓堀、難波、大阪の市場
              </p>
              <p>
                <strong class="text-neutral-800">所要時間の目安：</strong>要確認
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">ご予約前にご確認ください</strong>
              <p>
                ツアーの一部は予約を受け付けています。その他は旅行プランの参考例です。ご希望の日程で手配可能か、事前にお問い合わせください。
              </p>
              <p>
                <strong style="color:#262626">料金：お問い合わせ後に個別お見積もり</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  希望日・参加人数
                </li>
                <li>
                  集合場所・送迎の可否
                </li>
                <li>
                  対応言語・ガイドの有無
                </li>
                <li>
                  交通・入場料・食事などの含有内容
                </li>
                <li>
                  キャンセル・変更条件
                </li>
              </ul>
              <p style="margin-top:.5rem">
                WhatsAppで空き状況・お見積もりをご相談ください。
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                詳細を見る
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/ja/contact">予約について問い合わせる</a>
            </div>
          </div>
        </div>
      </article>
      <article class="tour-card bg-white rounded-2xl border border-red-100 overflow-hidden shadow-sm" data-tour-card="japan-suggested-4">
        <div class="bg-zap-soft">
          <img alt="Nara Day Trip" class="w-full h-72 object-contain" loading="lazy" src="/img/Japan_Tours/Nara_Day_Trip/nara-day-trip.jpg"/>
        </div>
        <div class="p-6">
          <div class="zap-extra-panel zap-sg-panel is-active is-active" data-zap-lang="ja" style="margin:0;padding:0;border:0;background:transparent">
            <span class="inline-block px-3 py-1 rounded-full bg-zap-soft text-zap-red text-xs font-bold">日本 • 奈良</span>
            <h3 class="text-xl font-bold text-neutral-900 mt-4">
              奈良日帰りツアー
            </h3>
            <p class="text-sm text-neutral-600 leading-relaxed mt-4">
              奈良公園の鹿、寺社、歴史ある街並みを訪ねる旅のアイデア。
            </p>
            <div class="zap-sg-extra hidden space-y-2 border-t border-red-100 pt-4 mt-4 text-sm text-neutral-600">
              <p>
                <strong class="text-neutral-800">主な見どころ：</strong>奈良公園、東大寺、ならまち
              </p>
              <p>
                <strong class="text-neutral-800">所要時間の目安：</strong>要確認
              </p>
            </div>
            <div style="margin-top:1rem;padding:1rem;border:1px solid #fee2e2;border-radius:1rem;background:#fffafa;color:#525252;font-size:.875rem;line-height:1.7">
              <strong style="color:#262626">ご予約前にご確認ください</strong>
              <p>
                ツアーの一部は予約を受け付けています。その他は旅行プランの参考例です。ご希望の日程で手配可能か、事前にお問い合わせください。
              </p>
              <p>
                <strong style="color:#262626">料金：お問い合わせ後に個別お見積もり</strong>
              </p>
              <ul style="margin:.45rem 0 0 1.1rem;list-style:disc">
                <li>
                  希望日・参加人数
                </li>
                <li>
                  集合場所・送迎の可否
                </li>
                <li>
                  対応言語・ガイドの有無
                </li>
                <li>
                  交通・入場料・食事などの含有内容
                </li>
                <li>
                  キャンセル・変更条件
                </li>
              </ul>
              <p style="margin-top:.5rem">
                WhatsAppで空き状況・お見積もりをご相談ください。
              </p>
            </div>
            <div class="flex flex-wrap gap-3 pt-1 mt-4">
              <button aria-expanded="false" class="text-sm font-bold text-zap-red underline underline-offset-4" data-sg-details="" type="button">
                詳細を見る
              </button>
              <a class="rounded-full bg-zap-red px-4 py-2 text-sm font-bold text-white hover:bg-zap-crimson" data-sg-inquiry="" href="/ja/contact">予約について問い合わせる</a>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</section>
`;
