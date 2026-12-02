export default `<section class="contact-page" id="view-contact">
  <div id="contact-modal">
    <div class="bg-white rounded-2xl max-w-lg w-full p-8 shadow-2xl border-2 border-zap-red/20 relative max-h-[90vh] overflow-y-auto">
      <div class="mb-6">
        <span class="text-xs font-bold text-zap-red uppercase tracking-widest">CONTACT US</span>
        <h2 class="text-2xl font-bold text-neutral-900 mt-1">
          無料相談・お問い合わせ
        </h2>
        <p class="text-sm text-neutral-600 mt-1">
          ご質問やご相談、パートナーシップのご検討など、お気軽にお問い合わせください。
        </p>
        <div class="contact-methods">
          <a href="tel:+815017214419"><span class="contact-method__label">日本</span><strong>+81 50-1721-4419</strong></a> <a href="tel:+855762719508"><span class="contact-method__label">カンボジア</span><strong>+855 76 271 9508</strong></a> <a href="mailto:info@zapartner-kh.com"><span class="contact-method__label">メール</span><strong>info@zapartner-kh.com</strong></a>
        </div>
      </div>
      <form class="space-y-4" id="contact-form">
        <div>
          <label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-category">ご相談内容の選択</label>
          <select class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base text-neutral-900 focus:outline-none focus:border-zap-red" id="contact-category" name="category">
            <option value="日本のホテル・民泊運営代行">
              日本のホテル・民泊運営代行
            </option>
            <option value="世界の民泊運営代行（グローバル）">
              世界の民泊運営代行
            </option>
            <option value="カンボジア資産形成・運用コンサルティング">
              カンボジア資産形成・運用コンサル
            </option>
            <option value="ZAP Tours（カンボジア国内・バリ島ツアー）">
              ZAP Tours（旅行・ツアー）
            </option>
            <option value="ZAP Foundation・提携・その他">
              その他のお問い合わせ
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-name">お名前 / 貴社名</label>
          <input class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-name" name="name" placeholder="山田 太郎" required="" type="text"/>
        </div>
        <div>
          <label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-email">メールアドレス</label>
          <input class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-email" name="email" placeholder="info@example.com" required="" type="email"/>
        </div>
        <div>
          <label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-message">メッセージ</label>
          <textarea class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-message" name="message" placeholder="ご相談内容をご記入ください。" required="" rows="3">
          </textarea>
        </div>
        <input autocomplete="off" id="contact-botcheck" name="botcheck" style="display:none" tabindex="-1" type="checkbox"/>
        <button class="w-full py-4 px-6 rounded-xl font-bold text-base text-white bg-zap-red hover:bg-zap-crimson shadow-md transition-all disabled:opacity-60" type="submit">
          無料相談を送信する
        </button>
      </form>
      <p class="hidden mt-4 text-sm font-bold text-red-600" id="contact-error" role="alert">
      </p>
      <div class="hidden mt-4 p-4 rounded-xl bg-zap-soft border border-red-200 text-zap-red text-sm" id="contact-success">
        <p class="font-bold">
          お問い合わせを受け付けました。
        </p>
        <p class="text-xs text-neutral-700 mt-1">
          担当者より折り返しご連絡いたします。
        </p>
      </div>
    </div>
  </div>
  <div class="contact-trust" aria-label="ZAPの強み">
    <div>
      <span class="contact-trust__icon">◎</span><span><strong>世界中をサポート</strong><small>世界各地のお客様を支援します。</small></span>
    </div>
    <div>
      <span class="contact-trust__icon">✦</span><span><strong>現地の専門知識</strong><small>カンボジアの深い知見があります。</small></span>
    </div>
    <div>
      <span class="contact-trust__icon">✓</span><span><strong>信頼できるパートナー</strong><small>お客様の成功を第一に考えます。</small></span>
    </div>
  </div>
</section>
`;
