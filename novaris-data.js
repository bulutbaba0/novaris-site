window.NovarisDB = {
  KEY: "novaris_craft_db_v3",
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
        logoUrl: "logo.png",
        bgUrl: "",
        serverIp: "novariscraft.mangoohost.live",
        version: "1.21.4 - 1.21.11",
        discordUrl: "https://discord.gg/XCDTTQDfeR",
        announcement: "Novaris Craft BoxMining aktif! Kayıt ol, kredi yükle, sandığını diz."
      },
      currentUser: null,
      users: [
        { nick: "FalconR7", email: "falcon@novaris.local", pass: "1234", credits: 1000, chest: ["Kit Kasa Anahtarı"] }
      ],
      recentCredits: [{ player: "FalconR7", amount: "1.000 kredi" }],
      recentOrders: [{ player: "FalconR7", item: "KİT KASA ANAHTARI" }],
      products: [
        { id: "vip", name: "BoxMining VIP", price: 150, tag: "POPÜLER", desc: "Özel etiket, haftalık maden kasası ve kit." },
        { id: "key5", name: "Kit Kasa Anahtarı x5", price: 90, tag: "BOX", desc: "Nadir kazma/zırh şansı ve anında teslimat." },
        { id: "pick", name: "Özel Kazma Kasası", price: 120, tag: "BOXMINING", desc: "Yüksek verimli kazma ve kozmetik dropları." }
      ],
      applications: [],
      tickets: [],
      downloads: []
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
        users: Array.isArray(p.users) && p.users.length ? p.users : base.users,
        products: Array.isArray(p.products) && p.products.length ? p.products : base.products
      };
    } catch {
      return this.defaults();
    }
  },
  save(data) {
    localStorage.setItem(this.KEY, JSON.stringify(data));
  }
};
