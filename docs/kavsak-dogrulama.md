# Kavşak doğrulama listesi

Bu kavşakların şerit verisi yapay zekâ ile üretildi ve henüz doğrulanmadı.
Doğrulanan kavşak `src/data/manual-junctions.ts` içinde `verified` alanı
doldurulunca uygulamada görünür.

**Nasıl kontrol edilir:**
1. "Street View" linkini aç; açılmazsa "Harita" linkinden sarı adamı yola sürükle.
2. Önce **konumun** doğru olup olmadığına bak (koordinat gerçekten bu kavşağı mı gösteriyor?).
3. Tabeladaki şerit sayısını, okları ve yönleri aşağıdaki tabloyla karşılaştır.
4. Street View fotoğrafının çekim tarihine bak (sol altta yazar); çok eskiyse not düş.
5. Doğruysa: `verified: { date: "YYYY-AA-GG", source: "Google Street View (çekim: AA/YYYY)" }` ekle.
   Yanlışsa: düzelt, sonra ekle. Emin değilsen ekleme.

Toplam: 33 kavşak

## 1. 15 Temmuz Şehitler Köprüsü — Avrupa Girişi

- [ ] Doğrulandı
- **id:** `15temmuz-avrupa`
- **Yaklaşım:** Sahil/Ortaköy/Beşiktaş yönünden
- **Konum:** 41.045, 29.034 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.045,29.034) · [Harita](https://www.google.com/maps/search/?api=1&query=41.045,29.034)
- **Tuzak uyarısı:** Köprüye sol şeritlerden geçilir; sağda kalırsan Sahil Yolu'na devam edersin.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | 15 Temmuz Köprüsü · Anadolu Yakası · Kadıköy |
| 2 | ↑ | 15 Temmuz Köprüsü · Anadolu Yakası |
| 3 | ↑ | Sahil Yolu Devam · Kuruçeşme |
| 4 | ↑ | Sahil Yolu · Arnavutköy |

## 2. 15 Temmuz Şehitler Köprüsü — Anadolu Girişi

- [ ] Doğrulandı
- **id:** `15temmuz-anadolu`
- **Yaklaşım:** Üsküdar/Beylerbeyi yönünden
- **Konum:** 41.045, 29.04 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.045,29.04) · [Harita](https://www.google.com/maps/search/?api=1&query=41.045,29.04)
- **Tuzak uyarısı:** Avrupa yakasına geçişte en sağ şerit Çevreyolu çıkışına gider.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | 15 Temmuz Köprüsü · Avrupa Yakası · Mecidiyeköy |
| 2 | ↑ | 15 Temmuz Köprüsü · Avrupa Yakası |
| 3 | ↗ | E-5 Çevre Yolu · Kadıköy |

## 3. FSM Köprüsü — Avrupa Yaklaşımı (Hisarüstü)

- [ ] Doğrulandı
- **id:** `fsm-avrupa-hisarustu`
- **Yaklaşım:** Hisarüstü/Levent yönünden
- **Konum:** 41.083, 29.057 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.083,29.057) · [Harita](https://www.google.com/maps/search/?api=1&query=41.083,29.057)
- **Tuzak uyarısı:** Çevreyolu (Hadımköy) ve FSM ayrımı 250 m kala başlar; karar bunu kaçırma.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | TEM Çevreyolu · Maslak · Hadımköy |
| 2 | ↗ | FSM Köprüsü · Kavacık · Anadolu Yakası |
| 3 | ↗ | FSM Köprüsü · Kavacık |
| 4 | ↗ | FSM Köprüsü · Anadolu · Sabiha Gökçen |

## 4. FSM Köprüsü — Anadolu Yaklaşımı (Kavacık)

- [ ] Doğrulandı
- **id:** `fsm-anadolu-kavacik`
- **Yaklaşım:** Kavacık/Beykoz yönünden
- **Konum:** 41.085, 29.06 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.085,29.06) · [Harita](https://www.google.com/maps/search/?api=1&query=41.085,29.06)
- **Tuzak uyarısı:** Kavacık'tan gelirken sağ şeritler FSM'ye, sol şeritler Çevreyolu (TEM Ankara) yönüne ayrılır.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | TEM Çevreyolu Devam · Ankara |
| 2 | ↖ | FSM Köprüsü · Avrupa Yakası · Mecidiyeköy |
| 3 | ↖ | FSM Köprüsü · Avrupa Yakası |

## 5. YSS Köprüsü — Avrupa Yaklaşımı (Odayeri)

- [ ] Doğrulandı
- **id:** `yss-avrupa-odayeri`
- **Yaklaşım:** Odayeri Gişeleri / Kuzey Marmara Otoyolu (O-7)
- **Konum:** 41.197, 29.107 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.197,29.107) · [Harita](https://www.google.com/maps/search/?api=1&query=41.197,29.107)
- **Tuzak uyarısı:** Otoyol ücretli; geri dönüş yok. HGS bakiyenden emin ol.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | YSS Köprüsü · Anadolu · Sabiha Gökçen |
| 2 | ↑ | YSS Köprüsü · Anadolu |
| 3 | ↑ | YSS Köprüsü · Pasaköy |

## 6. YSS Köprüsü — Anadolu Yaklaşımı (Pasaköy)

- [ ] Doğrulandı
- **id:** `yss-anadolu-pasakoy`
- **Yaklaşım:** Pasaköy/Çekmeköy yönünden
- **Konum:** 41.197, 29.111 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.197,29.111) · [Harita](https://www.google.com/maps/search/?api=1&query=41.197,29.111)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | YSS Köprüsü · Avrupa · Hadımköy |
| 2 | ↑ | YSS Köprüsü · Avrupa |
| 3 | ↑ | YSS Köprüsü · Odayeri |

## 7. Avrasya Tüneli — Avrupa Girişi (Kazlıçeşme)

- [ ] Doğrulandı
- **id:** `avrasya-avrupa-kazlicesme`
- **Yaklaşım:** Sahil yolu Bakırköy yönünden
- **Konum:** 40.998, 28.95 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.998,28.95) · [Harita](https://www.google.com/maps/search/?api=1&query=40.998,28.95)
- **Tuzak uyarısı:** Tünel girişine sol şeritten girilir. Sağ şeritte kalırsan Yedikule/Eminönü'ne çıkarsın.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | Avrasya Tüneli · Anadolu · Göztepe |
| 2 | ↑ | Avrasya Tüneli · Anadolu |
| 3 | ↗ | Sahil Devam · Yedikule · Eminönü |

## 8. Avrasya Tüneli — Anadolu Çıkışı (Göztepe)

- [ ] Doğrulandı
- **id:** `avrasya-anadolu-goztepe`
- **Yaklaşım:** Göztepe/Kalamış yönünden
- **Konum:** 40.97, 29.045 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.97,29.045) · [Harita](https://www.google.com/maps/search/?api=1&query=40.97,29.045)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | Avrasya Tüneli · Avrupa · Kazlıçeşme |
| 2 | ↑ | Avrasya Tüneli · Avrupa |
| 3 | ↗ | Bağdat Cd Devam · Kadıköy |

## 9. Mecidiyeköy Kavşağı

- [ ] Doğrulandı
- **id:** `mecidiyekoy`
- **Yaklaşım:** Şişli/Otomarsan yönünden
- **Konum:** 41.067, 28.999 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.067,28.999) · [Harita](https://www.google.com/maps/search/?api=1&query=41.067,28.999)
- **Tuzak uyarısı:** Boğaziçi Köprüsü ve TEM (FSM) ayrımı çok geç işaretlenir.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | E-5 Devam · Zincirlikuyu · Levent |
| 2 | ↑ | Boğaziçi Köprüsü · Anadolu Yakası |
| 3 | ↗ | Mecidiyeköy Meydan · Şişli |
| 4 | ↗ | Kağıthane · Sarıyer |

## 10. Levent — Akmerkez/Köprü Ayrımı

- [ ] Doğrulandı
- **id:** `levent-kopru-girisi`
- **Yaklaşım:** Levent merkez / Kanyon yönünden
- **Konum:** 41.082, 29.014 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.082,29.014) · [Harita](https://www.google.com/maps/search/?api=1&query=41.082,29.014)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | Maslak · Sarıyer · İGA Havalimanı |
| 2 | ↑ | Maslak Devam |
| 3 | ↗ | FSM Köprüsü · Anadolu Yakası |

## 11. 4. Levent — Maslak Çıkışı

- [ ] Doğrulandı
- **id:** `4-levent-maslak`
- **Yaklaşım:** Büyükdere Caddesi kuzey yönü
- **Konum:** 41.105, 29.022 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.105,29.022) · [Harita](https://www.google.com/maps/search/?api=1&query=41.105,29.022)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | Maslak Devam · Sarıyer |
| 2 | ↑ | İTÜ · Ayazağa |
| 3 | ↗ | Çevreyolu Çıkışı · FSM/TEM |

## 12. Hasdal Kavşağı (TEM × O-7)

- [ ] Doğrulandı
- **id:** `hasdal`
- **Yaklaşım:** TEM Avrupa yönünden
- **Konum:** 41.107, 28.827 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.107,28.827) · [Harita](https://www.google.com/maps/search/?api=1&query=41.107,28.827)
- **Tuzak uyarısı:** Kuzey Marmara Otoyolu (O-7) ve TEM (E-80) ayrımı 800 m kala başlar.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | TEM Devam · Edirne · Hadımköy |
| 2 | ↑ | TEM Devam |
| 3 | ↗ | O-7 Kuzey Marmara · İGA Havalimanı · YSS Köprüsü |
| 4 | ↗ | O-7 · İGA Havalimanı |

## 13. Mahmutbey TEM Gişeleri

- [ ] Doğrulandı
- **id:** `mahmutbey-giseleri`
- **Yaklaşım:** İstanbul içi → Edirne/Ankara çıkışı
- **Konum:** 41.062, 28.803 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.062,28.803) · [Harita](https://www.google.com/maps/search/?api=1&query=41.062,28.803)
- **Tuzak uyarısı:** HGS'siz şeritlerden geçme — para cezası.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | HGS · Yolcu Otobüsü |
| 2 | ↑ | HGS |
| 3 | ↑ | HGS · Otomobil |
| 4 | ↑ | HGS · Otomobil |

## 14. Bayrampaşa Kavşağı

- [ ] Doğrulandı
- **id:** `bayrampasa`
- **Yaklaşım:** TEM Avrupa girişi yönünden
- **Konum:** 41.04, 28.91 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.04,28.91) · [Harita](https://www.google.com/maps/search/?api=1&query=41.04,28.91)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | E-5 Devam · Eminönü · Aksaray |
| 2 | ↗ | TEM Avrupa · Edirne |
| 3 | ↗ | TEM Anadolu · Boğaziçi/FSM |

## 15. Edirnekapı O-3 Sağ Çıkışı

- [ ] Doğrulandı
- **id:** `edirnekapi-o3`
- **Yaklaşım:** O-3 doğu yönü — Edirnekapı çıkışı
- **Konum:** 41.027, 28.926 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.027,28.926) · [Harita](https://www.google.com/maps/search/?api=1&query=41.027,28.926)
- **Tuzak uyarısı:** 5 şeritten sadece en sağ şerit çıkıyor.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | O-3 Devam · Fatih |
| 2 | ↑ | O-3 Devam |
| 3 | ↑ | O-3 Devam |
| 4 | ↑ | O-3 Devam |
| 5 | ↗ | Edirnekapı Çıkışı · Tarihi Yarımada |

## 16. Cevizlibağ Kavşağı

- [ ] Doğrulandı
- **id:** `cevizlibag`
- **Yaklaşım:** E-5 Avrupa yönünden
- **Konum:** 41.001, 28.918 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.001,28.918) · [Harita](https://www.google.com/maps/search/?api=1&query=41.001,28.918)
- **Tuzak uyarısı:** Sahil yoluna inmek için en sağ şerit gerek.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | E-5 Devam · Topkapı · Aksaray |
| 2 | ↑ | E-5 Devam |
| 3 | ↗ | Sahil Yolu · Yenikapı Vapur · Eminönü |

## 17. Topkapı Kavşağı

- [ ] Doğrulandı
- **id:** `topkapi-bypass`
- **Yaklaşım:** E-5 yönünden tarihi yarımadaya
- **Konum:** 41.013, 28.93 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.013,28.93) · [Harita](https://www.google.com/maps/search/?api=1&query=41.013,28.93)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | E-5 Devam · Cevizlibağ |
| 2 | ↑ | Sulukule · Edirnekapı |
| 3 | ↗ | Topkapı Otogarı · Vatan Cd |

## 18. Aksaray Meydanı

- [ ] Doğrulandı
- **id:** `aksaray`
- **Yaklaşım:** Vatan Caddesi'nden geliş
- **Konum:** 41.012, 28.952 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.012,28.952) · [Harita](https://www.google.com/maps/search/?api=1&query=41.012,28.952)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | Sirkeci · Sultanahmet |
| 2 | ↗ | Yenikapı Vapur · Sahil Yolu |
| 3 | ↗ | Beyazıt · Eminönü |

## 19. Yenikapı Arabalı Vapur Girişi

- [ ] Doğrulandı
- **id:** `yenikapi-vapur`
- **Yaklaşım:** Sahil Yolu Bakırköy yönünden
- **Konum:** 40.998, 28.95 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.998,28.95) · [Harita](https://www.google.com/maps/search/?api=1&query=40.998,28.95)
- **Tuzak uyarısı:** Vapur gişesine girmek için en sağ şerit; orta şerit sahile devam.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | Sahil Devam · Yedikule · Eminönü |
| 2 | ↑ | Sahil Devam |
| 3 | ↗ | Vapur Gişeleri · Bandırma Bileti |

## 20. Bakırköy — E-5 / Sahil Yolu Ayrımı

- [ ] Doğrulandı
- **id:** `bakirkoy-sahil-e5`
- **Yaklaşım:** Yeşilköy/Florya yönünden
- **Konum:** 40.978, 28.84 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.978,28.84) · [Harita](https://www.google.com/maps/search/?api=1&query=40.978,28.84)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | Sahil Yolu Devam · Yedikule |
| 2 | ↖ | E-5 Çevreyolu · Bahçelievler |
| 3 | ↖ | E-5 Çevreyolu · Cevizlibağ |

## 21. Florya Sahil Sapağı

- [ ] Doğrulandı
- **id:** `florya`
- **Yaklaşım:** Sahil yolu Avcılar yönünden
- **Konum:** 40.978, 28.78 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.978,28.78) · [Harita](https://www.google.com/maps/search/?api=1&query=40.978,28.78)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | Sahil Devam · Yeşilköy · Bakırköy |
| 2 | ↗ | Florya Plajları · Atatürk Köşkü |

## 22. Eminönü — Galata Köprüsü Girişi

- [ ] Doğrulandı
- **id:** `eminonu-galata`
- **Yaklaşım:** Sirkeci/Hocapaşa yönünden
- **Konum:** 41.018, 28.974 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.018,28.974) · [Harita](https://www.google.com/maps/search/?api=1&query=41.018,28.974)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | Galata Köprüsü · Karaköy |
| 2 | ↗ | Eminönü Meydan · Mısır Çarşısı |

## 23. Karaköy — Tünel/Tarlabaşı/Sahil Ayrımı

- [ ] Doğrulandı
- **id:** `karakoy`
- **Yaklaşım:** Galata Köprüsü çıkışı
- **Konum:** 41.024, 28.978 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.024,28.978) · [Harita](https://www.google.com/maps/search/?api=1&query=41.024,28.978)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↗ | Tarlabaşı · Taksim |
| 2 | ↑ | Sahil Devam · Kabataş · Beşiktaş |
| 3 | ↗ | Galata Köprüsü Üst · Karaköy Meydan |

## 24. Kabataş Sahil

- [ ] Doğrulandı
- **id:** `kabatas`
- **Yaklaşım:** Karaköy yönünden Beşiktaş'a doğru
- **Konum:** 41.034, 28.994 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.034,28.994) · [Harita](https://www.google.com/maps/search/?api=1&query=41.034,28.994)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | Sahil Devam · Beşiktaş · Ortaköy |
| 2 | ↗ | Dolmabahçe Stadı · Beşiktaş Meydan |

## 25. Üsküdar Meydanı

- [ ] Doğrulandı
- **id:** `uskudar-meydan`
- **Yaklaşım:** Bağlarbaşı/Çamlıca yönünden
- **Konum:** 41.025, 29.016 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.025,29.016) · [Harita](https://www.google.com/maps/search/?api=1&query=41.025,29.016)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | Sahil Devam · Kadıköy |
| 2 | ↗ | Üsküdar İskele · Vapur |
| 3 | ↗ | Selamsız · Çamlıca |

## 26. Kadıköy İskele Önü

- [ ] Doğrulandı
- **id:** `kadikoy-iskele`
- **Yaklaşım:** Bağdat Caddesi'nden
- **Konum:** 40.992, 29.022 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.992,29.022) · [Harita](https://www.google.com/maps/search/?api=1&query=40.992,29.022)
- **Tuzak uyarısı:** Vapur iskelesine en sağ şerit; orta sahil/Marmaray.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | Marmaray · Otogar Altgeçit |
| 2 | ↑ | Moda · Fenerbahçe |
| 3 | ↗ | Kadıköy İskele · Vapur |

## 27. Bağdat Cd. Suadiye Sapağı

- [ ] Doğrulandı
- **id:** `bagdat-suadiye`
- **Yaklaşım:** Bostancı yönünden — 2 şeritli yol
- **Konum:** 40.962, 29.078 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.962,29.078) · [Harita](https://www.google.com/maps/search/?api=1&query=40.962,29.078)
- **Tuzak uyarısı:** İki şerit ayrılır: sağ Bağdat'a devam, sol sahile iner.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↖ | Sahil Yolu · Fenerbahçe |
| 2 | ↑ | Bağdat Cd Devam · Erenköy |

## 28. Maltepe — D100 / Sahil Ayrımı

- [ ] Doğrulandı
- **id:** `maltepe-sahil`
- **Yaklaşım:** Kadıköy/Kartal yönünden
- **Konum:** 40.935, 29.146 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.935,29.146) · [Harita](https://www.google.com/maps/search/?api=1&query=40.935,29.146)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | D-100 Devam · Kartal · Pendik |
| 2 | ↑ | D-100 Devam |
| 3 | ↗ | Sahil Devam · Maltepe Sahil Parkı |

## 29. Kartal D100 Sapağı

- [ ] Doğrulandı
- **id:** `kartal-d100`
- **Yaklaşım:** Kartal merkezden geçiş
- **Konum:** 40.91, 29.185 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.91,29.185) · [Harita](https://www.google.com/maps/search/?api=1&query=40.91,29.185)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | D-100 Devam · Pendik |
| 2 | ↑ | D-100 Devam |
| 3 | ↗ | Kartal Meydan · Sahil |

## 30. Pendik — Sabiha Gökçen Sapağı

- [ ] Doğrulandı
- **id:** `pendik-saw`
- **Yaklaşım:** D-100 Pendik yönünden
- **Konum:** 40.882, 29.27 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.882,29.27) · [Harita](https://www.google.com/maps/search/?api=1&query=40.882,29.27)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | D-100 Devam · Tuzla · Gebze |
| 2 | ↑ | D-100 Devam |
| 3 | ↗ | Sabiha Gökçen Havalimanı |

## 31. Çamlıca TEM Kavşağı

- [ ] Doğrulandı
- **id:** `camlica-tem`
- **Yaklaşım:** Üsküdar/Acıbadem yönünden
- **Konum:** 41.018, 29.075 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.018,29.075) · [Harita](https://www.google.com/maps/search/?api=1&query=41.018,29.075)
- **Tuzak uyarısı:** TEM Avrupa (FSM) ve TEM Ankara ayrımı 500 m kala başlar.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | TEM Avrupa · FSM Köprüsü |
| 2 | ↑ | TEM Devam |
| 3 | ↗ | TEM Ankara · Kavacık · Kartal |

## 32. Kavacık TEM Girişi

- [ ] Doğrulandı
- **id:** `kavacik-tem`
- **Yaklaşım:** FSM Köprüsü çıkışından
- **Konum:** 41.097, 29.094 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.097,29.094) · [Harita](https://www.google.com/maps/search/?api=1&query=41.097,29.094)

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | TEM Anadolu Devam · Çamlıca · Ankara |
| 2 | ↑ | TEM Devam |
| 3 | ↗ | Kavacık Çıkışı · Beykoz |

## 33. İGA İstanbul Havalimanı Sapağı

- [ ] Doğrulandı
- **id:** `iga-havalimani-sapagi`
- **Yaklaşım:** O-7 Kuzey Marmara batı yönünden
- **Konum:** 41.265, 28.75 · [Street View](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.265,28.75) · [Harita](https://www.google.com/maps/search/?api=1&query=41.265,28.75)
- **Tuzak uyarısı:** Yolcu çıkışı (Departures) için üst kat; karşılama için alt kat — son kavşakta ayrılır.

| Şerit | Ok | Gittiği yerler |
|---|---|---|
| 1 | ↑ | O-7 Devam · Edirne |
| 2 | ↗ | İGA Havalimanı · Yolcu Çıkış (Departures) |
| 3 | ↗ | İGA Havalimanı · Karşılama (Arrivals) |

