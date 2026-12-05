# ENS101 Final Projesi — Detaylı Uygulama Yol Haritası

- **Proje:** Rocket Simulation Game (MATLAB / GNU Octave)
- **Teslim Tarihi:** 8 Ocak 2027, 17:00
- **Öncelik Stratejisi:** Kod yapısı (%40), 5 zorunlu seviye (%20) ve test/rapor (%20) toplam ağırlığın %80'ini oluşturur. Çekirdek fizik motoru ve modüler mimari doğrulanmadan görsel süsleme veya bonus özelliklere geçilmez.

---

## Önerilen Klasör ve Modül Mimarisi

```text
rocket-sim/
├── main.m                     # Tek giriş noktası
├── README.md                  # Kurulum ve oynanış talimatları
├── config/
│   └── rockets_config.m       # Roket tipleri (kütle, F_max, t_burn) ve sabitler
├── physics/
│   ├── step_rocket.m          # Tek zaman adımı entegrasyonu (Euler / RK4)
│   ├── simulate_flight.m      # Tüm uçuş yörüngesini hesaplayan çekirdek
│   └── check_collision.m      # Doğru parçası – çember çarpışma kontrolü
├── game/
│   ├── level_manager.m        # 5 seviyenin kuralları ve geçişleri
│   ├── update_targets.m       # Level 5 hareketli hedef konum fonksiyonları
│   └── calculate_score.m      # Seviye bazlı puanlama mantığı
├── ui/
│   ├── create_game_ui.m       # Pencere, kontrol paneli ve grafik eksenleri
│   ├── animate_flight.m       # Yörünge ve roket animasyonu
│   └── draw_hud.m             # İrtifa, hız, menzil, yakıt göstergeleri
└── tests/
    └── validate_physics.m     # Analitik çözümlerle sayısal doğrulama
```

---

## Faz 0 — Tasarım ve Ortam Kurulumu (6 – 7 Aralık 2026)

- [ ] Ana ortamı kesinleştir (MATLAB veya GNU Octave) ve klasör iskeletini oluştur.
- [ ] Veri yapılarını (`rocket`, `params`, `result` struct) standartlaştır.
- [ ] Fiziksel varsayımlar listesini çıkar (sabit $g = 9.81\,\text{m/s}^2$, düz yüzey, başlangıçta sürtünmesiz ortam).

## Faz 1 — Fizik Motoru ve Analitik Doğrulama (8 – 12 Aralık 2026)

- [ ] `step_rocket.m`: Yanma aşaması ($t \le t_{\text{burn}}$) ve serbest uçuş ($t > t_{\text{burn}}$) ivme denklemleri; $F_y \le mg$ durumunda yerden kalkmama kontrolü.
- [ ] `simulate_flight.m`: Euler ($\Delta t = 0.01\,\text{s}$) ve opsiyonel RK4; $y \le 0$ anında doğrusal interpolasyonla kesin iniş zamanı.
- [ ] `tests/validate_physics.m`: $\Delta t \in \{0.1, 0.01, 0.001\}$ değerleri için sayısal ve analitik $h_{\max}$ karşılaştırması ve bağıl hata tablosu.

## Faz 2 — 5 Seviyenin Oyun Mantığı (13 – 19 Aralık 2026)

- [ ] `rockets_config.m`: En az 3 dengeli roket profili.
- [ ] Level 1 (Dikey Fırlatma) ve Level 2 (Hedef İrtifa) mantığı ve skorlama.
- [ ] Level 3 (Açılı Fırlatma) ve Level 4 (Sabit Hedefler — doğru parçası–çember çarpışma kontrolü ile tunneling önleme).
- [ ] Level 5 (Hareketli Hedefler — `update_targets.m` ile zaman-bağımlı hedef konumu ve eşzamanlı çarpışma kontrolü).

## Faz 3 — Teknik Arayüz ve Animasyon (20 – 26 Aralık 2026)

- [ ] `create_game_ui.m`: Seviye/roket seçici, itki slider/kutusu, açı girişi (Level 3–5), Fırlat ve Sıfırla kontrolleri.
- [ ] `animate_flight.m`: `animatedline` / `XData`-`YData` güncellemesi ve `drawnow limitrate` ile akıcı çizim.
- [ ] `draw_hud.m`: Anlık irtifa, hız, kalan yanma süresi, hedef bilgisi ve mat teknik renk paleti (`#F7F6F2`, `#1A1D21`, `#1B365D`, `#A8382B`, `#2D5E40`).

## Faz 4 — Seçili Ek Özellikler (Kademe Ayrılması & Paraşüt) ve Uç Testler (27 – 30 Aralık 2026)

- [ ] **İki Kademeli Roket Ayrılması (Multi-Stage Separation):** 1. kademe yakıtı bittiğinde ($t = t_{\text{burn1}}$) boş 1. kademe kütlesini ($m_{1,\text{dry}}$) at, 2. kademe motorunu ateşle ve grafikte MECO / Staging noktasını işaretle.
- [ ] **Paraşüt Açma ve Güvenli İniş (Recovery Phase):** Tepe noktası sonrası alçalışta ($v_y < 0$ ve $y \le y_{\text{deploy}}$) paraşüt sürüklenme alanını ($A_{\text{chute}}, C_{d,\text{chute}}$) devreye al; iniş hızı $\le 5\,\text{m/s}$ ise kurtarma bonusu ver.
- [ ] Uç durum testleri (`%0` itki, yetersiz itki, `0°`/`90°` açı, kademe ayrılması kütle kontrolü, paraşütsüz iniş, seviye geçiş temizliği).

## Faz 5 — Teknik Rapor ve Teknik Poster (31 Aralık 2026 – 5 Ocak 2027)

- [ ] 8 zorunlu bölümden oluşan teknik raporu tamamla.
- [ ] Analitik doğrulama grafikleri, akış şemaları ve 5 seviye ekran görüntülerini yerleştir.
- [ ] 3 sütunlu mühendislik posterini mat, yüksek kontrastlı ve baskıya uygun şekilde hazırla.

## Faz 6 — Paketleme, Temiz Kurulum Testi ve Teslim (6 – 8 Ocak 2027, 17:00)

- [ ] Proje klasörünü başka bir dizine kopyalayıp tek komutla (`main.m`) çalıştırarak bağımlılık kontrolü yap.
- [ ] `README.md` ve fonksiyon açıklamalarını gözden geçir.
- [ ] Sunumda gelebilecek temel fizik ve sayısal yöntem sorularına hazırlan.

---

## PDF Dışı Önerilen Ekstra Mühendislik Özellikleri (v2 Kapsamı: 1 & 3)

1. **[v2 KAPSAMINDA] İki Kademeli Roket Ayrılması (Multi-Stage Separation):** 1. kademe yakıtı bitince boş gövde kütlesi atılır, 2. kademe ateşlenir; yörünge üzerinde ayrılma noktası (MECO / Staging) işaretlenir.
2. **İrtifa Bağımlı Atmosfer Yoğunluğu ve Max-Q:** $\rho(y) = \rho_0 e^{-y/H}$ üstel atmosfer modeli ile maksimum dinamik basınç ($q = \frac{1}{2}\rho v^2$) noktasının tespiti.
3. **[v2 KAPSAMINDA] Paraşüt Açma ve Güvenli İniş (Recovery Phase):** Alçalışta belirli irtifada sürüklenme alanı ($A$) ve $C_d$ artışı; güvenli iniş hızı ($\le 5\,\text{m/s}$) bonusu.
4. **Uçuş Sonrası Telemetri Paneli ve CSV Dışa Aktarma:** `İrtifa(t)`, `Hız(t)` ve `G-Kuvveti(t)` alt grafikleri (`subplot`) + tek tuşla `.csv` çıktısı.
5. **Önceki Deneme Hayalet Yörüngesi (Ghost Trajectory):** Bir önceki atışın kesikli gri çizgiyle grafikte kalması.
6. **Canlı Sayısal Çözücü Karşılaştırması (Euler vs RK4):** Aynı fırlatmanın iki çözücüyle üst üste çizdirilip $\Delta t$ hassasiyetinin canlı gösterilmesi.
7. **Ters Problem Çözücü / Otomatik Nişan Hesaplayıcı:** Hedef irtifa veya sabit hedef için gereken yaklaşık itki/açı değerini bisection / `fzero` ile bulan mühendislik ipucu aracı.
8. **İrtifa Katmanlı Rüzgâr Profili (Wind Shear):** İrtifaya göre yön ve şiddet değiştiren rüzgâr katmanları ve göreceli hız üzerinden sürüklenme hesabı.
