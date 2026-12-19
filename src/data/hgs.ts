// HGS (Hızlı Geçiş Sistemi) 2026 ücret tarifesi — 1. sınıf araç (otomobil).
// Köprü/tünel ücretlerinin TEK kaynağı burası; data/bridges.ts buradan okur.
// Açık API yok; rakamlar operatör resmi sayfalarından manuel toplandı.
// "Son güncelleme" tarihiyle birlikte gösterilecek.

export type HgsToll = {
  id: string;
  name: string;
  group: "kopru" | "otoyol" | "tunel";
  // 1. sınıf araç tek geçiş (TL)
  class1Tl: number;
  // Operatör/yönetici
  operator: string;
  // Resmi tarife sayfası
  tariffUrl: string;
  // İsteğe bağlı kısa açıklama (örn. "İstanbul-Anadolu", "tüm güzergah")
  description?: string;
};

export const HGS_TARIFF = {
  updatedAt: "2026-12-19",
  source: "KGM tarifeleri (1 Ocak 2026 + 1 Temmuz 2026 YİD güncellemesi)",
  tolls: [
    // ---- KÖPRÜLER ----
    // 15 Temmuz ve FSM: KGM, 1 Ocak 2026'dan beri 59 TL (1 Temmuz'da değişmedi).
    {
      id: "kopru-15temmuz",
      name: "15 Temmuz Şehitler Köprüsü",
      group: "kopru",
      class1Tl: 59,
      operator: "KGM",
      tariffUrl: "https://www.kgm.gov.tr",
      description: "Boğaz · İstanbul iç geçiş",
    },
    {
      id: "kopru-fsm",
      name: "Fatih Sultan Mehmet Köprüsü",
      group: "kopru",
      class1Tl: 59,
      operator: "KGM",
      tariffUrl: "https://www.kgm.gov.tr",
      description: "Boğaz · TEM bağlantılı",
    },
    // YİD geçişleri: 1 Temmuz 2026 tarifesi.
    {
      id: "kopru-yss",
      name: "Yavuz Sultan Selim Köprüsü",
      group: "kopru",
      class1Tl: 110,
      operator: "3. Köprü ve Otoyol A.Ş.",
      tariffUrl: "https://3kib.com",
      description: "Kuzey Marmara · her iki yönde ücretli",
    },
    {
      id: "kopru-osmangazi",
      name: "Osmangazi Köprüsü",
      group: "kopru",
      class1Tl: 1170,
      operator: "Otoyol A.Ş. (NÖMAYG)",
      tariffUrl: "https://osmangazikoprusu.com",
      description: "Gebze-Orhangazi · Yalova bağlantısı",
    },
    {
      id: "kopru-canakkale",
      name: "1915 Çanakkale Köprüsü",
      group: "kopru",
      class1Tl: 1170,
      operator: "Çanakkale Otoyol",
      tariffUrl: "https://www.1915canakkale.com",
      description: "Lapseki-Gelibolu",
    },
    // ---- TÜNEL ----
    {
      id: "tunel-avrasya",
      name: "Avrasya Tüneli",
      group: "tunel",
      class1Tl: 330,
      operator: "ATAŞ",
      tariffUrl: "https://avrasyatuneli.com",
      description: "Gündüz tarifesi · gece %50 indirimli (165 TL)",
    },
    // ---- OTOYOL SEGMENTLERİ ----
    // Not: id'ler geriye uyumluluk için korunuyor; isimler doğrulanabilen
    // resmi segmentlere çevrildi.
    {
      id: "otoyol-tem-istanbul-ankara",
      name: "Anadolu Otoyolu (Çamlıca → Akıncı)",
      group: "otoyol",
      class1Tl: 338,
      operator: "KGM",
      tariffUrl: "https://www.kgm.gov.tr",
      description: "İstanbul-Ankara tam güzergah",
    },
    {
      id: "otoyol-o7-kuzeymarmara",
      name: "Kuzey Marmara (Kurnaköy → TEM Akyazı)",
      group: "otoyol",
      class1Tl: 600,
      operator: "ICA",
      tariffUrl: "https://icaotoyol.com.tr",
      description: "Anadolu yakası kesimi · YSS Köprüsü ayrıca ücretli",
    },
    {
      id: "otoyol-o5-istanbul-izmir",
      name: "O-5 İstanbul-İzmir (tam güzergah)",
      group: "otoyol",
      class1Tl: 2525,
      operator: "Otoyol A.Ş.",
      tariffUrl: "https://www.otoyolas.com.tr",
      description: "Gebze-İzmir · Osmangazi Köprüsü dahil",
    },
    {
      id: "otoyol-o4-tem-anadolu",
      name: "İstanbul-Edirne (Mahmutbey → Edirne)",
      group: "otoyol",
      class1Tl: 168,
      operator: "KGM",
      tariffUrl: "https://www.kgm.gov.tr",
      description: "Trakya tam güzergah",
    },
  ] satisfies HgsToll[],
};

/** Tek kaynak: diğer modüller ücreti buradan okur. */
export function tollOf(id: string): number {
  const t = HGS_TARIFF.tolls.find((x) => x.id === id);
  if (!t) throw new Error(`Bilinmeyen geçiş: ${id}`);
  return t.class1Tl;
}

export const HGS_QUERY_URL = "https://hgs.ptt.gov.tr/Sayfalar/HGSBakiye.aspx";
export const HGS_OFFICIAL_HOME = "https://hgs.ptt.gov.tr";
