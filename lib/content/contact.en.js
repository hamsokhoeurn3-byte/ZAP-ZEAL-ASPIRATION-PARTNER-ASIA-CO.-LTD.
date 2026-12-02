export default `<section class="contact-page" id="view-contact">
  <div id="contact-modal">
    <div class="bg-white rounded-2xl max-w-lg w-full p-8 shadow-2xl border-2 border-zap-red/20 relative max-h-[90vh] overflow-y-auto">
      <div class="mb-6">
        <span class="text-xs font-bold text-zap-red uppercase tracking-widest">CONTACT US</span>
        <h2 class="text-2xl font-bold text-neutral-900 mt-1">
          Contact Us
        </h2>
        <p class="text-sm text-neutral-600 mt-1">
          We’d love to hear from you. Whether you have a question, need consultation, or want to explore opportunities, feel free to reach out.
        </p>
        <div class="contact-methods">
          <a href="tel:+815017214419"><span class="contact-method__label">Japan</span><strong>+81 50-1721-4419</strong></a> <a href="tel:+855762719508"><span class="contact-method__label">Cambodia</span><strong>+855 76 271 9508</strong></a> <a href="mailto:info@zapartner-kh.com"><span class="contact-method__label">Email Us</span><strong>info@zapartner-kh.com</strong></a>
        </div>
      </div>
      <form class="space-y-4" id="contact-form">
        <div>
          <label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-category">Select your inquiry</label>
          <select class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base text-neutral-900 focus:outline-none focus:border-zap-red" id="contact-category" name="category">
            <option value="日本のホテル・民泊運営代行">
              Japan hotel &amp; short-term rental management
            </option>
            <option value="世界の民泊運営代行（グローバル）">
              Global Short-Term Rental Management
            </option>
            <option value="カンボジア資産形成・運用コンサルティング">
              Cambodia asset building &amp; investment consulting
            </option>
            <option value="ZAP Tours（カンボジア国内・バリ島ツアー）">
              ZAP Tours (Travel &amp; Tours)
            </option>
            <option value="ZAP Foundation・提携・その他">
              Other inquiries
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-name">Name / Company</label>
          <input class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-name" name="name" placeholder="John Smith" required="" type="text"/>
        </div>
        <div>
          <label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-email">Email address</label>
          <input class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-email" name="email" placeholder="info@example.com" required="" type="email"/>
        </div>
        <div>
          <label class="block text-sm font-bold text-neutral-700 mb-1" for="contact-message">Message</label>
          <textarea class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-base focus:outline-none focus:border-zap-red" id="contact-message" name="message" placeholder="Please describe your inquiry." required="" rows="3">
          </textarea>
        </div>
        <input autocomplete="off" id="contact-botcheck" name="botcheck" style="display:none" tabindex="-1" type="checkbox"/>
        <button class="w-full py-4 px-6 rounded-xl font-bold text-base text-white bg-zap-red hover:bg-zap-crimson shadow-md transition-all disabled:opacity-60" type="submit">
          Send free consultation request
        </button>
      </form>
      <p class="hidden mt-4 text-sm font-bold text-red-600" id="contact-error" role="alert">
      </p>
      <div class="hidden mt-4 p-4 rounded-xl bg-zap-soft border border-red-200 text-zap-red text-sm" id="contact-success">
        <p class="font-bold">
          We have received your inquiry.
        </p>
        <p class="text-xs text-neutral-700 mt-1">
          Our staff will get back to you shortly.
        </p>
      </div>
    </div>
  </div>
  <div class="contact-trust" aria-label="Why contact ZAP">
    <div>
      <span class="contact-trust__icon">◎</span><span><strong>Global Support</strong><small>We support clients worldwide.</small></span>
    </div>
    <div>
      <span class="contact-trust__icon">✦</span><span><strong>Local Expertise</strong><small>With deep knowledge in Cambodia.</small></span>
    </div>
    <div>
      <span class="contact-trust__icon">✓</span><span><strong>Trusted Partner</strong><small>Your success is our priority.</small></span>
    </div>
  </div>
</section>
`;
