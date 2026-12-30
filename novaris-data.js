window.NovarisDB = {
  KEY: "novaris_craft_db_v4",
  ADMIN_PIN: "ASHHASHSAHASHASHA",
  esc(v) {
    return String(v ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  },
  defaults() {
    return {
      theme: {
        fontFamily: '"Segoe UI", system-ui, -apple-system, Roboto, sans-serif',
        accent: "#22d3ee",
        secondary: "#14b8a6",
        logoUrl: "logo.png",
        bgUrl: "",
        serverIp: "novariscraft.mangoohost.live",
        version: "1.21.4 - 1.21.11",
        discordUrl: "https://discord.gg/XCDTTQDfeR",
        announcement: "Novaris Craft BoxMining v4 yayında! Hesap aç, kredi yükle, sıralamada zirveye çık."
      },
      currentUser: null,
      users: [
        { nick: "FalconR7", email: "falcon@novaris.local", pass: "1234", credits: 1000, mined: 48200, chest: ["Kit Kasa Anahtarı"] },
        { nick: "hanskazan", email: "hans@novaris.local", pass: "1234", credits: 450, mined: 29400, chest: [] },
        { nick: "yasnbaba1numara", email: "yasn@novaris.local", pass: "1234", credits: 300, mined: 19800, chest: [] }
      ],
      giftCodes: {
        NOVARIS100: 100,
        FALCONR7: 250,
        BOXMINING500: 500
      },
      redeemedByUser: {},
      recentCredits: [{ player: "FalconR7", amount: "1.000 kredi", time: "Bugün" }],
      recentOrders: [{ player: "FalconR7", item: "KİT KASA ANAHTARI", time: "Bugün" }],
      products: [
        { id: "vip", name: "BoxMining VIP", price: 150, tag: "POPÜLER", desc: "Özel etiket, haftalık maden kasası ve geniş kit." },
        { id: "key5", name: "Kit Kasa Anahtarı x5", price: 90, tag: "BOX", desc: "Nadir kazma/zırh şansı ve anında teslimat." },
        { id: "pick", name: "Özel Kazma Kasası", price: 120, tag: "BOXMINING", desc: "Yüksek verimli kazma ve kozmetik dropları." },
        { id: "booster", name: "2x Maden Booster", price: 200, tag: "BOOST", desc: "BoxMining alanında ekstra kazım ve kredi desteği." }
      ],
      applications: [],
      tickets: [],
      downloads: [],
      auditLogs: [
        { time: "Sistem", actor: "Admin", text: "Novaris Craft v4 veri tabanı başlatıldı." }
      ]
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
        users: Array.isArray(p.users) && p.users.length ? p.users : base.users,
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
    if (data.auditLogs.length > 80) data.auditLogs.length = 80;
  }
};
