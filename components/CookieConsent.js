"use client";

import { useEffect, useState, useCallback } from "react";

const STORAGE_KEY = "zap_cookie_consent";
const CONSENT_VERSION = 1;
const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

const CATEGORIES = ["analytics", "marketing", "preferences"];

const COPY = {
  en: {
    bannerTitle: "Cookie Consent",
    bannerMessage:
      "We use cookies to improve your browsing experience, analyze website traffic, and understand how visitors interact with our website. You can accept all cookies, reject optional cookies, or customize your preferences.",
    acceptAll: "Accept All",
    rejectOptional: "Reject Optional",
    customize: "Customize Preferences",
    privacyLink: "Privacy Policy",
    settingsTitle: "Cookie Settings",
    settingsIntro:
      "Choose which optional cookie categories to allow. Strictly necessary cookies are always enabled for security and core functionality.",
    necessary: "Strictly Necessary Cookies",
    necessaryDesc:
      "Required for security, essential website functionality, and basic preferences. Always enabled.",
    analytics: "Analytics Cookies",
    analyticsDesc:
      "Helps us understand website traffic and visitor behavior so we can improve the site.",
    marketing: "Marketing Cookies",
    marketingDesc:
      "Used for advertising and marketing measurement.",
    preferences: "Preference Cookies",
    preferencesDesc:
      "Remembers your choices, such as language preference, for a better experience.",
    alwaysOn: "Always on",
    optional: "Optional",
    enable: "Enable",
    disable: "Disable",
    save: "Save Choices",
    cancel: "Cancel",
    footerSettings: "Cookie Settings",
    consentSaved: "Your cookie preferences have been saved.",
  },
  ja: {
    bannerTitle: "Cookie に関する同意",
    bannerMessage:
      "当社は、閲覧体験の向上、ウェブサイトトラフィックの分析、訪問者のサイト利用状況の把握のために Cookie を使用しています。すべての Cookie を受け入れるか、オプション Cookie を拒否するか、設定をカスタマイズできます。",
    acceptAll: "すべて受け入れる",
    rejectOptional: "オプションを拒否",
    customize: "設定をカスタマイズ",
    privacyLink: "プライバシーポリシー",
    settingsTitle: "Cookie 設定",
    settingsIntro:
      "許可するオプション Cookie カテゴリを選択してください。厳密に必要な Cookie は、セキュリティと主要機能のため常に有効です。",
    necessary: "厳密に必要な Cookie",
    necessaryDesc:
      "セキュリティ、ウェブサイトの基本機能、および基本設定に必要です。常に有効です。",
    analytics: "アナリティクス Cookie",
    analyticsDesc:
      "ウェブサイトのトラフィックと訪問者の行動を把握し、サイトの改善に役立てます。",
    marketing: "マーケティング Cookie",
    marketingDesc:
      "広告およびマーケティングの測定に使用します。",
    preferences: "設定 Cookie",
    preferencesDesc:
      "言語設定などの選択を記憶し、より快適な体験を提供します。",
    alwaysOn: "常に有効",
    optional: "オプション",
    enable: "有効",
    disable: "無効",
    save: "選択を保存",
    cancel: "キャンセル",
    footerSettings: "Cookie 設定",
    consentSaved: "Cookie の設定が保存されました。",
  },
  zh: {
    bannerTitle: "Cookie 同意",
    bannerMessage:
      "我们使用 Cookie 改善您的浏览体验、分析网站流量并了解访问者如何与我们的网站互动。您可以接受所有 Cookie、拒绝可选 Cookie、或自定义偏好设置。",
    acceptAll: "接受全部",
    rejectOptional: "拒绝可选",
    customize: "自定义偏好",
    privacyLink: "隐私政策",
    settingsTitle: "Cookie 设置",
    settingsIntro:
      "选择允许的可选 Cookie 类别。严格必需的 Cookie 始终启用，用于安全性和核心功能。",
    necessary: "严格必需 Cookie",
    necessaryDesc:
      "用于安全性、基本网站功能和基础偏好设置。始终启用。",
    analytics: "分析 Cookie",
    analyticsDesc:
      "帮助我们了解网站流量和访问者行为，以便改进网站。",
    marketing: "营销 Cookie",
    marketingDesc:
      "用于广告和营销效果衡量。",
    preferences: "偏好设置 Cookie",
    preferencesDesc:
      "记住您的选择，例如语言偏好，提供更好的体验。",
    alwaysOn: "始终启用",
    optional: "可选",
    enable: "启用",
    disable: "禁用",
    save: "保存选择",
    cancel: "取消",
    footerSettings: "Cookie 设置",
    consentSaved: "您的 Cookie 偏好设置已保存。",
  },
};

function defaultConsent() {
  return {
    version: CONSENT_VERSION,
    necessary: true,
    analytics: false,
    marketing: false,
    preferences: false,
    timestamp: Date.now(),
  };
}

function readConsent() {
  if (typeof window === "undefined") return defaultConsent();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== CONSENT_VERSION) return null;
    if (Date.now() - parsed.timestamp > CONSENT_MAX_AGE_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeConsent(consent) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // storage unavailable; silently ignore
  }
}

export default function CookieConsent({ locale = "en" }) {
  const t = COPY[locale] || COPY.en;
  const [consent, setConsent] = useState(defaultConsent());
  const [initialized, setInitialized] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const loadConsent = useCallback(() => {
    const saved = readConsent();
    if (saved) {
      setConsent(saved);
      setShowBanner(false);
    } else {
      setShowBanner(true);
    }
    setInitialized(true);
  }, []);

  useEffect(() => {
    loadConsent();
  }, [loadConsent]);

  const updateCategory = useCallback((category, enabled) => {
    setConsent((prev) => ({ ...prev, [category]: enabled, timestamp: Date.now() }));
  }, []);

  const acceptAll = useCallback(() => {
    const next = {
      ...defaultConsent(),
      analytics: true,
      marketing: true,
      preferences: true,
      timestamp: Date.now(),
    };
    setConsent(next);
    writeConsent(next);
    setShowBanner(false);
    setShowSettings(false);
  }, []);

  const rejectOptional = useCallback(() => {
    const next = {
      ...defaultConsent(),
      analytics: false,
      marketing: false,
      preferences: false,
      timestamp: Date.now(),
    };
    setConsent(next);
    writeConsent(next);
    setShowBanner(false);
    setShowSettings(false);
  }, []);

  const saveChoices = useCallback(() => {
    writeConsent(consent);
    setShowBanner(false);
    setShowSettings(false);
  }, [consent]);

  const openSettings = useCallback(() => {
    setShowBanner(false);
    setShowSettings(true);
  }, []);

  const closeSettings = useCallback(() => {
    setShowSettings(false);
  }, []);

  useEffect(() => {
    if (!initialized) return;
    window.__zapCookieConsent = consent;

    // Wire up footer "Cookie Settings" buttons (server-rendered HTML, no React onClick)
    const onFooterSettingsClick = (e) => {
      const btn = e.target.closest('[data-nav="cookie-settings"]');
      if (btn) {
        e.preventDefault();
        openSettings();
      }
    };
    document.addEventListener("click", onFooterSettingsClick);
    return () => {
      document.removeEventListener("click", onFooterSettingsClick);
    };
  }, [consent, initialized, openSettings]);

  if (!initialized) return null;

  return (
    <>
      {showBanner && (
        <div
          className="zap-cookie-banner fixed inset-x-0 bottom-0 z-[100000] flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 p-4 sm:p-6 sm:px-8 bg-white border-t border-neutral-200 shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-label={t.bannerTitle}
        >
          <div className="zap-cookie-message flex-1 min-w-0 sm:pr-6">
            <h3
              id="zap-cookie-banner-title"
              className="text-base sm:text-lg font-bold text-neutral-900 leading-tight"
            >
              {t.bannerTitle}
            </h3>
            <p
              id="zap-cookie-banner-desc"
              className="mt-1 text-sm sm:text-base text-neutral-600 leading-relaxed"
            >
              {t.bannerMessage}{" "}
              <a
                href={`/${locale}/privacy-policy`}
                className="text-zap-red font-semibold underline underline-offset-2 hover:text-zap-crimson"
                rel="noopener noreferrer"
              >
                {t.privacyLink}
              </a>
              .
            </p>
          </div>
          <div className="zap-cookie-actions flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-2">
            <button
              type="button"
              onClick={openSettings}
              className="inline-flex items-center justify-center px-4 sm:px-6 py-2.5 sm:py-2 text-sm sm:text-base font-medium text-neutral-700 bg-zap-soft hover:bg-zap-lightred rounded-xl border border-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zap-red focus-visible:ring-offset-2"
            >
              {t.customize}
            </button>
            <button
              type="button"
              onClick={rejectOptional}
              className="inline-flex items-center justify-center px-4 sm:px-6 py-2.5 sm:py-2 text-sm sm:text-base font-medium text-neutral-700 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zap-red focus-visible:ring-offset-2"
            >
              {t.rejectOptional}
            </button>
            <button
              type="button"
              onClick={acceptAll}
              className="inline-flex items-center justify-center px-4 sm:px-6 py-2.5 sm:py-2 text-sm sm:text-base font-medium text-white bg-zap-red hover:bg-zap-crimson rounded-xl shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zap-red focus-visible:ring-offset-2"
            >
              {t.acceptAll}
            </button>
          </div>
        </div>
      )}

      {showSettings && (
        <>
          <div
            className="fixed inset-0 z-[100001] bg-neutral-900/60 backdrop-blur-sm"
            onClick={closeSettings}
            aria-hidden="true"
          />
          <div
            className="fixed inset-x-0 top-1/4 sm:top-1/3 z-[100002] max-w-md w-full sm:w-[480px] mx-4 sm:mx-auto bg-white rounded-2xl shadow-2xl border border-neutral-200 flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-labelledby="zap-cookie-settings-title"
          >
            <div className="p-6 sm:p-8 border-b border-neutral-100">
              <h2
                id="zap-cookie-settings-title"
                className="text-xl sm:text-2xl font-bold text-neutral-900 leading-tight"
              >
                {t.settingsTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neutral-600 leading-relaxed">
                {t.settingsIntro}
              </p>
            </div>
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
              <div className="space-y-3">
                <div
                  className="flex items-start justify-between gap-3 p-3 rounded-xl border border-neutral-200 bg-white"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base font-semibold text-neutral-900">
                      {t.necessary}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-neutral-500 leading-relaxed">
                      {t.necessaryDesc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm text-neutral-500">{t.alwaysOn}</span>
                    <input
                      type="checkbox"
                      checked
                      readOnly
                      aria-label={t.necessary}
                      className="w-5 h-5 rounded border-neutral-300 text-zap-red focus:ring-zap-red"
                    />
                  </div>
                </div>
              </div>
              {CATEGORIES.map((cat) => {
                const key =
                  cat === "analytics"
                    ? t.analytics
                    : cat === "marketing"
                    ? t.marketing
                    : t.preferences;
                const desc =
                  cat === "analytics"
                    ? t.analyticsDesc
                    : cat === "marketing"
                    ? t.marketingDesc
                    : t.preferencesDesc;
                const checked = consent[cat];
                return (
                  <div
                    key={cat}
                    className="flex items-start justify-between gap-3 p-3 rounded-xl border border-neutral-200 bg-white"
                  >
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm sm:text-base font-semibold text-neutral-900">
                        {key}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-neutral-500 leading-relaxed">
                        {desc}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm text-neutral-500">
                        {checked ? t.enable : t.disable}
                      </span>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => updateCategory(cat, !checked)}
                        aria-label={key}
                        className="w-5 h-5 rounded border-neutral-300 text-zap-red focus:ring-zap-red"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-neutral-100 p-6 sm:p-8 flex flex-col sm:flex-row items-end justify-between gap-4">
              <button
                type="button"
                onClick={closeSettings}
                className="inline-flex items-center justify-center px-4 sm:px-6 py-2.5 sm:py-2 text-sm sm:text-base font-medium text-neutral-700 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zap-red focus-visible:ring-offset-2"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                onClick={saveChoices}
                className="inline-flex items-center justify-center px-4 sm:px-6 py-2.5 sm:py-2 text-sm sm:text-base font-medium text-white bg-zap-red hover:bg-zap-crimson rounded-xl shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zap-red focus-visible:ring-offset-2"
              >
                {t.save}
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}