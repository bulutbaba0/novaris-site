window.NovarisDB = {
  KEY: "novaris_craft_db_v1",
  defaults() {
    return {
      nick: "BTRC",
      credits: 0,
      adminPin: "novaris2026",
      chest: ["Kit Kasa Anahtarı"],
      recentCredits: [{ player: "FalconR7", amount: "1.000 kredi" }],
      recentOrders: [{ player: "FalconR7", item: "KİT KASA ANAHTARI" }],
      applications: [
        { form: "NovarisCraft BoxMining D.Rehber Başvuru Formu", player: "BTRC", status: "Beklemede" }
      ],
      tickets: [],
      downloads: []
    };
  },
  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      return raw ? { ...this.defaults(), ...JSON.parse(raw) } : this.defaults();
    } catch {
      return this.defaults();
    }
  },
  save(data) {
    localStorage.setItem(this.KEY, JSON.stringify(data));
  }
};
