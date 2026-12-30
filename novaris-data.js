window.NovarisDB = {
  KEY: "novaris_craft_db_v6",
  ADMIN_PIN: "ASHHASHSAHASHASHA",
  esc(v) {
    return String(v ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  },
  avatar(nick) {
    const clean = encodeURIComponent(String(nick || "Steve").trim() || "Steve");
    return `https://mc-heads.net/avatar/${clean}/40`;
  },
  defaults() {
    return {
      theme: {
        fontFamily: '"Segoe UI", system-ui, -apple-system, Roboto, sans-serif',
        accent: "#22d3ee",
        secondary: "#14b8a6",
        logoUrl: "logo.png",
        bgUrl: "",
        overlayOpacity: 0.86,
        serverIp: "novariscraft.mangoohost.live",
        version: "1.21.4 - 1.21.11",
        discordUrl: "https://discord.gg/XCDTTQDfeR",
        announcement: "Novaris Craft aktif! Hesabını aç, kredi yükle, sıralamada zirveye çık."
      },
      session: null,
      users: [],
      giftCodes: { NOVARIS100: 100, NOVAVIP250: 250 },
      redeemedByUser: {},
      recentCredits: [],
      recentOrders: [],
      products: [
        { id: "vip", name: "VIP", cat: "VIP", price: 80, tag: "VIP", desc: "Özel etiket, haftalık kit ve sohbet ayrıcalığı." },
        { id: "mvip", name: "MVIP", cat: "VIP", price: 100, tag: "VIP", desc: "Genişletilmiş kit, kasa desteği ve özel renk." },
        { id: "novavip", name: "NOVAVIP", cat: "VIP", price: 125, tag: "POPÜLER", desc: "Özel rozet, öncelikli giriş ve avantajlı kitler." },
        { id: "novavip_plus", name: "NOVAVIP+", cat: "VIP", price: 150, tag: "PRO", desc: "Üst seviye VIP hakları, ekstra sandık ve bonus." },
        { id: "sponsor", name: "SPONSOR", cat: "VIP", price: 350, tag: "ÖZEL", desc: "Sunucuya en üst düzey destek ve özel unvan." },
        { id: "key5", name: "Kasa Anahtarı x5", cat: "Anahtarlar", price: 90, tag: "ANAHTAR", desc: "Kasalar için 5 adet anahtar." },
        { id: "kit_box", name: "Özel Kit Sandığı", cat: "Kitler", price: 120, tag: "KİT", desc: "Seviye atlatan ekipman ve kozmetik seti." }
      ],
      applications: [],
      tickets: [],
      downloads: [],
      auditLogs: []
    };
  },
  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      const base = this.defaults();
      if (!raw) return base;
      const p = JSON.parse(raw);
      return {
        ...base,
        ...p,
        theme: { ...base.theme, ...(p.theme || {}) },
        giftCodes: { ...base.giftCodes, ...(p.giftCodes || {}) },
        users: Array.isArray(p.users) ? p.users : [],
        products: Array.isArray(p.products) && p.products.length ? p.products : base.products
      };
    } catch {
      return this.defaults();
    }
  },
  save(data) {
    localStorage.setItem(this.KEY, JSON.stringify(data));
  },
  log(data, actor, text) {
    data.auditLogs.unshift({
      time: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
      actor,
      text
    });
    if (data.auditLogs.length > 100) data.auditLogs.length = 100;
  }
};
