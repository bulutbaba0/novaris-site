window.NovarisDB = {
  KEY: "novaris_craft_db_v2",
  DEFAULT_PIN_HASH: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a", // novaris2026
  esc(v) {
    return String(v ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  },
  async sha256(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  },
  defaults() {
    return {
      nick: "BTRC",
      email: "bulutxbabomen@gmail.com",
      credits: 0,
      adminPinHash: this.DEFAULT_PIN_HASH,
      announcement: "Novaris Craft 1.21.4 - 1.21.11 aktif! Bağımsız mağaza ve destek sistemi yayında.",
      redeemedCodes: [],
      cart: [],
      chest: ["Kit Kasa Anahtarı"],
      products: [
        { id: "vip", name: "Novaris VIP", price: 150, tag: "POPÜLER", desc: "Özel etiket, haftalık kasa ve genişletilmiş kit." },
        { id: "key5", name: "Kit Kasa Anahtarı x5", price: 90, tag: "BOX", desc: "Nadir silah/zırh şansı ve anında teslimat." },
        { id: "weapon", name: "Özel Silah Kasası", price: 120, tag: "PVE/PVP", desc: "Özel yetenekli kılıç ve kozmetik dropları." }
      ],
      recentCredits: [{ player: "FalconR7", amount: "1.000 kredi" }],
      recentOrders: [{ player: "FalconR7", item: "KİT KASA ANAHTARI" }],
      applications: [
        { form: "NovarisCraft BoxMining D.Rehber Başvuru Formu", player: "BTRC", dc: "falconr7", status: "Beklemede" }
      ],
      tickets: [],
      downloads: []
    };
  },
  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      const base = this.defaults();
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      return {
        ...base,
        ...parsed,
        products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : base.products
      };
    } catch {
      return this.defaults();
    }
  },
  save(data) {
    localStorage.setItem(this.KEY, JSON.stringify(data));
  }
};
