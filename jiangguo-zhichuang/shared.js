// 疆果智创 — 跨页面共享状态、全局三语界面切换（zh / ug / kk）、登录与积分流水（localStorage）

const STORAGE_KEY = "jiangguo_zhichuang_state_v2";

const DEFAULT_ACCOUNT = {
  uiLang: "zh",
  loggedIn: false,
  tierKey: "tier.guest",
  isPaid: false,
  credits: 0,
  logs: [],
  handoffAsset: {
    name: "和田大骏枣 · 礼盒装",
    img: "./assets/poster-dates.jpg",
    lang: "zh",
    title: "和田骏枣 · 日照凝甜",
    sub: "皮薄肉厚，自然树上风干 · 产地鲜采直发"
  }
};

function loadAccount() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_ACCOUNT);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_ACCOUNT),
      ...parsed,
      handoffAsset: {
        ...DEFAULT_ACCOUNT.handoffAsset,
        ...(parsed.handoffAsset || {})
      }
    };
  } catch {
    return structuredClone(DEFAULT_ACCOUNT);
  }
}

function saveAccount(acc) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(acc));
  } catch {
    // Ignore storage quota errors
  }
}

window.JG = {
  account: loadAccount(),
  pendingAction: null,

  t(key, vars = {}) {
    const lang = this.account.uiLang || "zh";
    const dict = (window.JG_I18N && window.JG_I18N[lang]) || (window.JG_I18N && window.JG_I18N.zh) || {};
    let str = dict[key] ?? (window.JG_I18N?.zh?.[key] ?? key);
    Object.entries(vars).forEach(([k, v]) => {
      str = str.replaceAll(`{${k}}`, String(v));
    });
    return str;
  },

  PRESET_PRODUCTS: {
    dates: {
      name: "和田大骏枣 · 礼盒装",
      desc: "新疆和田原产地直发，自然日照风干，肉厚核小，适合中秋与年货礼赠。",
      img: "./assets/poster-dates.jpg",
      copy: {
        zh: {
          tag: "新疆核心产区直发",
          title: "和田骏枣 · 日照凝甜",
          sub: "皮薄肉厚，自然树上风干 · 产地鲜采直发"
        },
        ug: {
          tag: "خوتەن ئەسلىي ماكانىدىن",
          title: "خوتەن چوڭ چىلانى · تەبىئىي تاتلىق",
          sub: "پوستى نېپىز، ئېتى قېلىن · قۇياش نۇرىدا تەبىئىي قۇرۇتۇلغان"
        },
        kk: {
          tag: "حوتان وندىرىس ورنىنان",
          title: "حوتان ۇلكەن شىلانى · تابيعي ءتاتتى",
          sub: "قابىعى جۇقا، ەتى قالىڭ · كۇن ساۋلەسىندە تابيعي كەپتىرىلگەن"
        }
      }
    },
    walnut: {
      name: "阿克苏 185 纸皮核桃",
      desc: "阿克苏温宿产区当季新果，手捏即开、果仁饱满酥香，原味无漂白。",
      img: "./assets/poster-dates.jpg",
      copy: {
        zh: {
          tag: "阿克苏温宿当季新果",
          title: "纸皮核桃 · 一捏即开",
          sub: "天山雪水灌溉 · 原味无漂白，饱满酥脆留香"
        },
        ug: {
          tag: "ئاقسۇ يېڭى مەھسۇلاتى",
          title: "نېپىز پوستلۇق ياڭاق · چۈرۈك ھەم مەززىلىك",
          sub: "تەڭرىتاغ قار سۈيىدە ئۆسكەن · ساپ تەبىئىي، مېغىزى تولۇق"
        },
        kk: {
          tag: "اقسۋ جاڭا ءونىمى",
          title: "جۇقا قابىقتى جاڭعاق · قولمەن شاعىلادى",
          sub: "تاڭىرتاۋ قار سۋىمەن وسكەن · تابيعي ءدام، ءدانى تولىق"
        }
      }
    },
    raisin: {
      name: "吐鲁番荫房绿葡萄干",
      desc: "吐鲁番无核白鲜果自然荫干，颗粒晶莹清甜不腻，开袋即食。",
      img: "./assets/video-oasis.jpg",
      copy: {
        zh: {
          tag: "吐鲁番自然荫干工艺",
          title: "无核绿香妃 · 清甜晶莹",
          sub: "不加糖精防腐剂 · 留住火焰山下的阳光果香"
        },
        ug: {
          tag: "تۇرپان سايىدا قۇرۇتۇلغان",
          title: "تۇرپان يېشىل قۇرۇق ئۈزۈمى · ساپ تاتلىق",
          sub: "ئۇرۇقسىز، تەبىئىي سايىدا قۇرۇتۇلغان · تەمى يېقىملىق"
        },
        kk: {
          tag: "تۇرپان كولەڭكەدە كەپتىرىلگەن",
          title: "تۇرپان جاسىل مەيىزى · تابيعي ءتاتتى",
          sub: "سۇيەكسىز، قوسپاسىز · كۇن شۋاعىنا قانعان ءدام"
        }
      }
    }
  },

  nowTimeStr() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
  },

  showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  },

  setUiLang(lang) {
    if (!["zh", "ug", "kk"].includes(lang)) return;
    this.account.uiLang = lang;
    saveAccount(this.account);
    this.applyTranslations();
    document.dispatchEvent(new CustomEvent("jg:langchange", { detail: { lang } }));
  },

  applyTranslations() {
    const lang = this.account.uiLang || "zh";
    const isRtl = lang !== "zh";
    document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang === "zh" ? "zh-CN" : lang === "ug" ? "ug-CN" : "kk-Arab-CN");

    const langNames = { zh: "汉语", ug: "ئۇيغۇرچە", kk: "قازاقشا" };
    const triggerLabel = document.getElementById("uiLangTriggerLabel");
    if (triggerLabel) {
      triggerLabel.textContent = langNames[lang] || "汉语";
      triggerLabel.setAttribute("dir", isRtl ? "rtl" : "ltr");
    }

    document.querySelectorAll("[data-ui-lang]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.uiLang === lang);
      btn.setAttribute("aria-selected", String(btn.dataset.uiLang === lang));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = this.t(el.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = this.t(el.dataset.i18nHtml);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", this.t(el.dataset.i18nPlaceholder));
    });

    this.renderShellUI();
  },

  addCreditLog(title, delta) {
    this.account.credits = Math.max(0, this.account.credits + delta);
    this.account.logs.unshift({
      title,
      delta,
      time: this.nowTimeStr(),
      balanceAfter: this.account.credits
    });
    saveAccount(this.account);
    this.renderShellUI();
  },

  saveHandoffAsset(asset) {
    this.account.handoffAsset = { ...this.account.handoffAsset, ...asset };
    saveAccount(this.account);
  },

  openModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = false;
  },

  closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  },

  openUpgradeModal(requiredCredits, actionName) {
    const diff = Math.max(1, requiredCredits - this.account.credits);
    const desc = document.getElementById("upgradeModalDesc");
    if (desc) {
      const lang = this.account.uiLang;
      if (lang === "ug") {
        desc.textContent = `بۇ مەشغۇلاتقا ${requiredCredits} نومۇر كېتىدۇ، ھازىرقى قالدۇق ${this.account.credits} نومۇر (${diff} نومۇر كەم). دوست تەكلىپ قىلىپ (+10 نومۇر) ياكى ئەزا بولۇپ داۋاملاشتۇرۇڭ.`;
      } else if (lang === "kk") {
        desc.textContent = `بۇل ارەكەتكە ${requiredCredits} ۇپاي قاجەت، قازىرگى قالدىق ${this.account.credits} ۇپاي (${diff} ۇپاي جەتپەيدى). دوس شاقىرىپ (+10 ۇپاي) نەمەسە مۇشەلىك اشىڭىز.`;
      } else {
        desc.textContent = `${actionName}需消耗 ${requiredCredits} 积分，您当前余额为 ${this.account.credits} 积分（还差 ${diff} 积分）。可邀请 1 位同行好友立赠 10 积分，或前往会员页升级散户包 / 标准月卡。`;
      }
    }
    this.openModal("upgradeModal");
  },

  requireLogin(actionFn) {
    if (this.account.loggedIn) {
      actionFn();
    } else {
      this.pendingAction = actionFn;
      this.openModal("loginModal");
    }
  },

  grantReferralBonus() {
    if (!this.account.loggedIn) {
      this.account.loggedIn = true;
      this.account.tierKey = "tier.free";
      this.addCreditLog("新用户注册礼遇（限领一次）", 20);
    }
    this.addCreditLog("邀请同行商家注册奖励", 10);
    this.showToast("+10 积分 / نومۇر / ۇپاي");
  },

  renderShellUI() {
    const navCreditText = document.getElementById("navCreditText");
    const navLoginBtn = document.getElementById("navLoginBtn");
    const freeWatermarkChip = document.getElementById("freeWatermarkChip");

    if (navCreditText && navLoginBtn) {
      if (!this.account.loggedIn) {
        navCreditText.textContent = this.t("nav.guestCredits");
        navLoginBtn.textContent = this.t("nav.loginBtn");
      } else {
        navCreditText.textContent = this.t("nav.balance", { n: this.account.credits });
        navLoginBtn.textContent = this.t(this.account.tierKey || "tier.free");
      }
    }

    if (freeWatermarkChip) {
      freeWatermarkChip.hidden = this.account.isPaid;
    }

    const balNum = document.getElementById("ledgerBalanceNum");
    const tierBadge = document.getElementById("ledgerTierBadge");
    const summary = document.getElementById("ledgerAccountSummary");
    const list = document.getElementById("ledgerList");

    if (balNum) balNum.textContent = String(this.account.credits);
    if (tierBadge) tierBadge.textContent = this.t(this.account.tierKey || "tier.guest");
    if (summary) {
      summary.textContent = this.account.loggedIn
        ? "138****2026 · credit_logs"
        : this.t("nav.guestCredits");
    }
    if (list) {
      if (this.account.logs.length === 0) {
        list.innerHTML = `<li class="ledger-empty">${this.t("ledger.empty")}</li>`;
      } else {
        list.innerHTML = this.account.logs
          .map(
            (item) => `
          <li class="ledger-item">
            <div>
              <strong>${item.title}</strong>
              <small>${item.time} · ${item.balanceAfter}</small>
            </div>
            <span class="ledger-delta ${item.delta >= 0 ? "ledger-delta--plus" : "ledger-delta--minus"}">
              ${item.delta >= 0 ? "+" : ""}${item.delta}
            </span>
          </li>`
          )
          .join("");
      }
    }
  },

  mountTopLangSwitcher() {
    const actions = document.querySelector(".top-nav__actions");
    if (!actions || actions.querySelector(".ui-lang-dropdown")) return;

    const dropdown = document.createElement("div");
    dropdown.className = "ui-lang-dropdown";
    dropdown.innerHTML = `
      <button class="ui-lang-trigger" id="uiLangTrigger" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="选择界面语言">
        <svg class="ui-lang-trigger__globe" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.3" />
          <ellipse cx="8" cy="8" rx="3.1" ry="6.5" stroke="currentColor" stroke-width="1.2" />
          <line x1="1.8" y1="8" x2="14.2" y2="8" stroke="currentColor" stroke-width="1.2" />
        </svg>
        <span id="uiLangTriggerLabel">汉语</span>
        <svg class="ui-lang-trigger__caret" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <div class="ui-lang-menu" id="uiLangMenu" role="listbox" hidden>
        <button class="ui-lang-option" type="button" role="option" data-ui-lang="zh">
          <span class="ui-lang-option__native">汉语</span>
          <small class="ui-lang-option__sub">简体中文</small>
        </button>
        <button class="ui-lang-option" type="button" role="option" data-ui-lang="ug">
          <span class="ui-lang-option__native" dir="rtl">ئۇيغۇرچە</span>
          <small class="ui-lang-option__sub">维吾尔语</small>
        </button>
        <button class="ui-lang-option" type="button" role="option" data-ui-lang="kk">
          <span class="ui-lang-option__native" dir="rtl">قازاقشا</span>
          <small class="ui-lang-option__sub">哈萨克语</small>
        </button>
      </div>
    `;

    // Place on the far right (after login button)
    actions.appendChild(dropdown);

    const trigger = dropdown.querySelector("#uiLangTrigger");
    const menu = dropdown.querySelector("#uiLangMenu");

    const closeMenu = () => {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      dropdown.classList.remove("is-open");
    };

    const toggleMenu = () => {
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      trigger.setAttribute("aria-expanded", String(willOpen));
      dropdown.classList.toggle("is-open", willOpen);
    };

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    dropdown.querySelectorAll("[data-ui-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.setUiLang(btn.dataset.uiLang);
        closeMenu();
      });
    });

    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) closeMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  },

  mountSharedModals() {
    this.mountTopLangSwitcher();

    const shell = document.createElement("div");
    shell.innerHTML = `
      <div class="modal-backdrop" id="loginModal" hidden role="dialog" aria-modal="true" aria-labelledby="loginModalTitle">
        <div class="modal-card">
          <button class="modal-close" type="button" data-close-modal="loginModal" aria-label="关闭">×</button>
          <span class="tier-tag tier-tag--gold-light" data-i18n="modal.loginTag"></span>
          <h3 class="modal-title" id="loginModalTitle" data-i18n="modal.loginTitle"></h3>
          <p class="modal-desc" data-i18n="modal.loginDesc"></p>
          <div class="field-group">
            <label class="field-label" for="phoneInput" data-i18n="modal.phoneLabel"></label>
            <input id="phoneInput" class="input" type="tel" value="138 0991 2026" />
          </div>
          <div class="field-group">
            <label class="field-label" for="otpInput" data-i18n="modal.otpLabel"></label>
            <input id="otpInput" class="input" type="text" value="882610" />
          </div>
          <button class="btn btn--primary btn--block" id="confirmLoginBtn" type="button" data-i18n="modal.loginSubmit"></button>
          <p class="modal-footnote" data-i18n="modal.loginNote"></p>
        </div>
      </div>

      <div class="modal-backdrop" id="upgradeModal" hidden role="dialog" aria-modal="true" aria-labelledby="upgradeModalTitle">
        <div class="modal-card">
          <button class="modal-close" type="button" data-close-modal="upgradeModal" aria-label="关闭">×</button>
          <span class="tier-tag tier-tag--gold-light" data-i18n="modal.upTag"></span>
          <h3 class="modal-title" id="upgradeModalTitle" data-i18n="modal.upTitle"></h3>
          <p class="modal-desc" id="upgradeModalDesc"></p>
          <div class="upgrade-options">
            <button class="btn btn--gold btn--block" id="modalReferralBtn" type="button" data-i18n="modal.upReferral"></button>
            <a class="btn btn--oasis btn--block" href="./pricing.html" data-i18n="modal.upPricing"></a>
          </div>
        </div>
      </div>

      <div class="drawer-backdrop" id="ledgerDrawer" hidden role="dialog" aria-modal="true" aria-labelledby="ledgerTitle">
        <div class="drawer-panel">
          <div class="drawer-head">
            <div>
              <h3 id="ledgerTitle" data-i18n="ledger.title"></h3>
              <p id="ledgerAccountSummary"></p>
            </div>
            <button class="modal-close" type="button" data-close-modal="ledgerDrawer" aria-label="关闭">×</button>
          </div>
          <div class="ledger-balance-box">
            <div>
              <span data-i18n="ledger.balanceLabel"></span>
              <strong id="ledgerBalanceNum">0</strong>
            </div>
            <span class="tier-tag tier-tag--gold" id="ledgerTierBadge"></span>
          </div>
          <div class="ledger-rollback-demo">
            <p data-i18n-html="ledger.rollbackDesc"></p>
            <button class="btn btn--sm btn--outline" id="simulateRollbackBtn" type="button" data-i18n="ledger.rollbackBtn"></button>
          </div>
          <ul class="ledger-list" id="ledgerList"></ul>
        </div>
      </div>

      <div class="toast" id="toast" role="status" aria-live="polite" hidden></div>
    `;
    document.body.appendChild(shell);

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => this.closeModal(btn.dataset.closeModal));
    });

    ["loginModal", "upgradeModal", "ledgerDrawer"].forEach((id) => {
      const el = document.getElementById(id);
      el?.addEventListener("click", (e) => {
        if (e.target === el) this.closeModal(id);
      });
    });

    document.getElementById("openLedgerBtn")?.addEventListener("click", () => this.openModal("ledgerDrawer"));
    document.getElementById("navLoginBtn")?.addEventListener("click", () => {
      if (!this.account.loggedIn) this.openModal("loginModal");
      else this.openModal("ledgerDrawer");
    });

    document.getElementById("confirmLoginBtn")?.addEventListener("click", () => {
      if (!this.account.loggedIn) {
        this.account.loggedIn = true;
        this.account.tierKey = "tier.free";
        this.addCreditLog("新用户注册礼遇（限领一次）", 20);
        this.showToast("+20 积分 / نومۇر / ۇپاي");
      }
      this.closeModal("loginModal");
      if (typeof this.pendingAction === "function") {
        const fn = this.pendingAction;
        this.pendingAction = null;
        fn();
      }
    });

    document.getElementById("modalReferralBtn")?.addEventListener("click", () => {
      this.grantReferralBonus();
      this.closeModal("upgradeModal");
    });

    document.getElementById("simulateRollbackBtn")?.addEventListener("click", () => {
      if (!this.account.loggedIn) {
        this.openModal("loginModal");
        return;
      }
      this.addCreditLog("预扣积分 · 异步生成任务提交", -2);
      setTimeout(() => {
        this.addCreditLog("异常回滚 · 上游超时自动退还积分", 2);
        this.showToast("+2 积分已自动退还");
      }, 450);
    });

    this.applyTranslations();
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.JG.mountSharedModals();
});
