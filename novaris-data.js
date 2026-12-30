window.NovarisDB = {
  KEY: "novaris_craft_db_v7",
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
        fontFamily: '"Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif',
        accent: "#8b5cf6",
        secondary: "#6366f1",
        logoUrl: "logo.png",
        bgUrl: "",
        overlayOpacity: 0.88,
        serverIp: "novariscraft.mangoohost.live",
        version: "1.21.4 - 1.21.11",
        discordUrl: "https://discord.gg/XCDTTQDfeR",
        announcement: "Novaris Craft mağazası yenilendi! VIP, Anahtar ve Kit paketleri aktif."
      },
      session: null,
      users: [],
      giftCodes: { NOVARIS100: 100, NOVAVIP250: 250 },
      redeemedByUser: {},
      recentCredits: [],
      recentOrders: [],
      products: [
        { id: "vip", name: "VIP", cat: "VIP", price: 80, tier: "bronze", desc: "Özel etiket, haftalık kit ve sohbet ayrıcalığı." },
        { id: "mvip", name: "MVIP", cat: "VIP", price: 100, tier: "gold", desc: "Genişletilmiş kit, kasa desteği ve özel renk." },
        { id: "novavip", name: "NOVAVIP", cat: "VIP", price: 125, tier: "cyan", desc: "Özel rozet, öncelikli giriş ve avantajlı kitler." },
        { id: "novavip_plus", name: "NOVAVIP+", cat: "VIP", price: 150, tier: "dark", desc: "Üst seviye VIP hakları, ekstra sandık ve bonus." },
        { id: "sponsor", name: "SPONSOR", cat: "VIP", price: 350, tier: "red", desc: "Sunucuya en üst düzey destek ve özel unvan." },
        { id: "key5", name: "KASA ANAHTARI X5", cat: "Anahtarlar", price: 90, tier: "key", desc: "Kasalar için 5 adet anahtar." },
        { id: "kit_box", name: "ÖZEL KİT SANDIĞI", cat: "Kitler", price: 120, tier: "kit", desc: "Seviye atlatan ekipman ve kozmetik seti." }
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
        ...base, ...p,
        theme: { ...base.theme, ...(p.theme || {}) },
        giftCodes: { ...base.giftCodes, ...(p.giftCodes || {}) },
        users: Array.isArray(p.users) ? p.users : [],
        products: Array.isArray(p.products) && p.products.length ? p.products : base.products
      };
    } catch { return this.defaults(); }
  },
  save(data) { localStorage.setItem(this.KEY, JSON.stringify(data)); },
  log(data, actor, text) {
    data.auditLogs.unshift({ time: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }), actor, text });
    if (data.auditLogs.length > 100) data.auditLogs.length = 100;
  }
};
