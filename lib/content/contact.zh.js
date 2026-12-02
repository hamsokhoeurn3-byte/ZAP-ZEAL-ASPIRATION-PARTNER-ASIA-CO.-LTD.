export default `<section class="contact-page" id="view-contact">
  <div id="contact-modal">
    <div class="bg-white rounded-2xl max-w-lg w-full p-8 shadow-2xl border-2 border-zap-red/20 relative max-h-[90vh] overflow-y-auto">
      <div class="mb-6">
        <span class="text-xs font-bold text-zap-red uppercase tracking-widest">CONTACT US</span>
        <h2 class="text-2xl font-bold text-neutral-900 mt-1">
          联系我们
        </h2>
        <p class="text-sm text-neutral-600 mt-1">
          欢迎联系我们咨询问题、获取建议，或探讨合作机会。
        </p>
        <div class="contact-methods">
          <a href="tel:+815017214419"><span class="contact-method__label">日本</span><strong>+81 50-1721-4419</strong></a> <a href="tel:+855762719508"><span class="contact-method__label">柬埔寨</span><strong>+855 76 271 9508</strong></a> <a href="mailto:info@zapartner-kh.com"><span class="contact-method__label">电子邮件</span><strong>info@zapartner-kh.com</strong></a>
        </div>
      </div>
      <form class="space-y-4" id="contact-form">
        <div>
          <label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-category">请选择咨询主题</label>
          <select class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base text-neutral-900 focus:outline-none focus:border-zap-red" id="contact-category" name="category">
            <option value="日本のホテル・民泊運営代行">
              日本酒店与民宿管理
            </option>
            <option value="世界の民泊運営代行（グローバル）">
              全球民宿托管
            </option>
            <option value="カンボジア資産形成・運用コンサルティング">
              柬埔寨资产规划与投资咨询
            </option>
            <option value="ZAP Tours（カンボジア国内・バリ島ツアー）">
              ZAP 旅游
            </option>
            <option value="ZAP Foundation・提携・その他">
              其他咨询
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-name">姓名／公司</label>
          <input class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-name" name="name" placeholder="张三" required="" type="text"/>
        </div>
        <div>
          <label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-email">电子邮箱</label>
          <input class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-email" name="email" placeholder="info@example.com" required="" type="email"/>
        </div>
        <div>
          <label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-message">留言</label>
          <textarea class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-message" name="message" placeholder="请描述您的咨询内容。" required="" rows="3">
          </textarea>
        </div>
        <input autocomplete="off" id="contact-botcheck" name="botcheck" style="display:none" tabindex="-1" type="checkbox"/>
        <button class="w-full py-4 px-6 rounded-xl font-bold text-base text-white bg-zap-red hover:bg-zap-crimson shadow-md transition-all disabled:opacity-60" type="submit">
          发送免费咨询
        </button>
      </form>
      <p class="hidden mt-4 text-sm font-bold text-red-600" id="contact-error" role="alert">
      </p>
      <div class="hidden mt-4 p-4 rounded-xl bg-zap-soft border border-red-200 text-zap-red text-sm" id="contact-success">
        <p class="font-bold">
          我们已收到您的咨询。
        </p>
        <p class="text-xs text-neutral-700 mt-1">
          我们的工作人员将尽快与您联系。
        </p>
      </div>
    </div>
  </div>
  <div class="contact-trust" aria-label="联系ZAP的理由">
    <div>
      <span class="contact-trust__icon">◎</span><span><strong>全球支持</strong><small>为世界各地的客户提供支持。</small></span>
    </div>
    <div>
      <span class="contact-trust__icon">✦</span><span><strong>本地经验</strong><small>深耕柬埔寨，了解当地市场。</small></span>
    </div>
    <div>
      <span class="contact-trust__icon">✓</span><span><strong>值得信赖的伙伴</strong><small>您的成功是我们的首要目标。</small></span>
    </div>
  </div>
</section>
`;
