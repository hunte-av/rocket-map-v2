(function () {
  'use strict';

  const STORAGE_KEY = 'ens101_rocket_map_v2_progress';
  const DEADLINE = new Date('2027-01-08T17:00:00+03:00');

  const PHASES = [
    {
      id: 'faz-0',
      badge: 'FAZ 0',
      title: 'Tasarım ve Ortam Kurulumu',
      dates: '6 – 7 Aralık 2026',
      goal: 'Kod yazmaya başlamadan önce araç setini, klasör yapısını, veri şemalarını ve fiziksel varsayımları sabitlemek.',
      tasks: [
        {
          id: 'f0-env',
          text: 'Ana geliştirme ortamını kesinleştir (MATLAB veya GNU Octave)',
          detail: 'Grafik ve uicontrol uyumluluğu için tek bir birincil ortam seç ve klasör iskeletini oluştur.'
        },
        {
          id: 'f0-structs',
          text: 'Veri yapılarını (struct) tanımla: rocket, params, result',
          detail: 'dry_mass, fuel_mass, max_thrust, burn_time, thrust_pct, launch_angle_deg, dt ve g alanlarını standartlaştır.'
        },
        {
          id: 'f0-assumptions',
          text: 'Fiziksel varsayımlar listesini çıkar',
          detail: 'Sabit yerçekimi (9.81 m/s²), düz yüzey, başlangıçta sürtünmesiz ortam — teknik raporun 3. bölüm taslağı.'
        }
      ]
    },
    {
      id: 'faz-1',
      badge: 'FAZ 1',
      title: 'Fizik Motoru ve Analitik Doğrulama',
      dates: '8 – 12 Aralık 2026',
      goal: 'Arayüze geçmeden önce 1D/2D hareket denklemlerini, sayısal entegrasyonu ve analitik doğrulama testlerini tamamlamak.',
      tasks: [
        {
          id: 'f1-eq',
          text: 'Yanma ve serbest uçuş ivme denklemlerini yaz (step_rocket.m)',
          detail: 'Açılı fırlatmada F_x ve F_y bileşenleri; F_y <= mg durumunda yerden kalkmama kontrolü.'
        },
        {
          id: 'f1-sim',
          text: 'Zaman adımlı uçuş döngüsünü kur (simulate_flight.m)',
          detail: 'Euler (dt = 0.01 s) ve opsiyonel RK4; y <= 0 anı için doğrusal interpolasyonla kesin iniş zamanı.'
        },
        {
          id: 'f1-validate',
          text: 'Analitik doğrulama scriptini çalıştır (tests/validate_physics.m)',
          detail: 'dt = 0.1, 0.01, 0.001 s için sayısal ve analitik h_max değerlerini karşılaştır; hata tablolarını rapor için kaydet.'
        }
      ]
    },
    {
      id: 'faz-2',
      badge: 'FAZ 2',
      title: '5 Seviyenin Oyun Mantığı',
      dates: '13 – 19 Aralık 2026',
      goal: 'Arayüzden bağımsız olarak komut satırından doğrulanabilen 5 seviye, hedef üretimi ve çarpışma motorunu yazmak.',
      tasks: [
        {
          id: 'f2-catalog',
          text: 'Roket kataloğunu oluştur (config/rockets_config.m)',
          detail: 'En az 3 dengeli roket profili: Hafif Araştırma, Standart Orta, Ağır İtki.'
        },
        {
          id: 'f2-l1-l2',
          text: 'Level 1 (Dikey) ve Level 2 (Hedef İrtifa) mantığını yaz',
          detail: 'Roketin ulaşabileceği aralıkta geçerli hedef irtifa üretimi ve hata oranına dayalı puanlama.'
        },
        {
          id: 'f2-l3-l4',
          text: 'Level 3 (Açılı) ve Level 4 (Sabit Hedefler) mantığını yaz',
          detail: 'Maksimum irtifa, menzil hesabı ve doğru parçası–çember mesafesiyle tunneling önleyici çarpışma kontrolü.'
        },
        {
          id: 'f2-l5',
          text: 'Level 5 (Hareketli Hedefler) zaman senkronizasyonunu kur',
          detail: 'Sabit hızlı veya sinüzoidal hareket desenleri (update_targets.m) ve her t_k adımında eşzamanlı çarpışma kontrolü.'
        }
      ]
    },
    {
      id: 'faz-3',
      badge: 'FAZ 3',
      title: 'Teknik Arayüz, Görselleştirme ve Animasyon',
      dates: '20 – 26 Aralık 2026',
      goal: 'Sade, okunaklı, uçuş telemetri paneli estetiğinde arayüz ve akıcı roket animasyonu geliştirmek.',
      tasks: [
        {
          id: 'f3-ui',
          text: 'Ana pencere ve kontrol panelini oluştur (ui/create_game_ui.m)',
          detail: 'Seviye ve roket seçici, itki slider/kutusu, açı girişi (Level 3–5), Fırlat ve Sıfırla butonları.'
        },
        {
          id: 'f3-anim',
          text: 'Performanslı yörünge animasyonunu yaz (ui/animate_flight.m)',
          detail: 'animatedline / XData-YData güncellemesi ve drawnow limitrate; Level 5 hareketli hedef eşzamanlı çizimi.'
        },
        {
          id: 'f3-hud',
          text: 'Telemetri göstergelerini ve renk disiplinini uygula (ui/draw_hud.m)',
          detail: 'Anlık irtifa, hız, kalan yanma süresi, skor; açık zemin ve mat lacivert/kiremit/yeşil paleti.'
        }
      ]
    },
    {
      id: 'faz-4',
      badge: 'FAZ 4',
      title: 'Seçili Ek Özellikler (Kademe Ayrılması & Paraşüt) ve Uç Testler',
      dates: '27 – 30 Aralık 2026',
      goal: '5 zorunlu seviye hatasız çalıştıktan sonra seçilen iki mühendislik özelliğini (İki Kademeli Ayrılma ve Paraşüt Kurtarma) entegre edip tüm uç durumları test etmek.',
      tasks: [
        {
          id: 'f4-staging',
          text: 'İki Kademeli Roket Ayrılması (Multi-Stage Separation) ekle',
          detail: '1. kademe yakıtı bitince (t = t_burn1) boş 1. kademe kütlesini (m_stage1_dry) at, 2. kademe motorunu ateşle ve grafikte MECO / Staging noktasını işaretle.'
        },
        {
          id: 'f4-parachute',
          text: 'Paraşüt Açma ve Güvenli İniş (Recovery Phase) ekle',
          detail: 'Tepe noktası (apogee) sonrası alçalışta (v_y < 0 ve y ≤ y_deploy) paraşüt sürüklenme alanını (A_chute, C_d) devreye al; iniş hızı ≤ 5 m/s ise kurtarma bonusu ver.'
        },
        {
          id: 'f4-edge',
          text: 'Uç durum (edge case) testlerini tamamla',
          detail: '%0 ve yetersiz itki, 0°/90° açı, kademe ayrılmasında kütle/sıfır kontrolü, paraşüt açılmadan yere çarpma ve seviye geçişlerinde grafik temizliği.'
        }
      ]
    },
    {
      id: 'faz-5',
      badge: 'FAZ 5',
      title: 'Teknik Rapor ve Teknik Poster',
      dates: '31 Aralık 2026 – 5 Ocak 2027',
      goal: 'Değerlendirmenin %30’unu oluşturan 8 bölümlük teknik raporu ve mühendislik posterini tamamlamak.',
      tasks: [
        {
          id: 'f5-report',
          text: '8 zorunlu bölümlü teknik raporu yaz',
          detail: 'Giriş, fizik modeli, varsayımlar, sayısal yöntemler, mimari/akış şemaları, 5 seviye, doğrulama, sonuç.'
        },
        {
          id: 'f5-charts',
          text: 'Doğrulama grafiklerini ve 5 seviye ekran görüntülerini üret',
          detail: 'Euler vs analitik hata grafiği, Δt hassasiyet tablosu ve yüksek çözünürlüklü 5 seviye görüntüsü.'
        },
        {
          id: 'f5-poster',
          text: '3 sütunlu mühendislik posterini tasarla',
          detail: 'Sol: Fizik & Sayısal Yöntem, Orta: Mimari & 5 Seviye, Sağ: Doğrulama & Sonuçlar (mat, baskıya uygun tasarım).'
        }
      ]
    },
    {
      id: 'faz-6',
      badge: 'FAZ 6',
      title: 'Paketleme, Temiz Kurulum Testi ve Teslim',
      dates: '6 – 8 Ocak 2027 (17:00)',
      goal: 'Projenin başka bir bilgisayarda sorunsuz çalıştığını doğrulamak ve sunuma hazırlanmak.',
      tasks: [
        {
          id: 'f6-clean',
          text: 'Temiz klasörde tek komutla (main.m) çalıştırma testi yap',
          detail: 'Harici yol/dosya bağımlılığı olmadığını doğrula; README.md başlatma talimatlarını güncelle.'
        },
        {
          id: 'f6-defense',
          text: 'Sunum ve mühendislik soruları provası yap',
          detail: 'Δt seçimi, yakıt bitimi sonrası yükselme (atalet) ve Level 5 çarpışma mantığı açıklamalarına hazırlan.'
        }
      ]
    }
  ];

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Yerel depolama kapalıysa sessizce devam et
    }
  }

  let progress = loadProgress();
  let showOnlyRemaining = false;

  const phasesContainer = document.getElementById('phases-container');
  const overallPercentEl = document.getElementById('overall-percent');
  const overallBarEl = document.getElementById('overall-bar');
  const taskCounterEl = document.getElementById('task-counter');
  const filterCheckbox = document.getElementById('filter-remaining');
  const resetBtn = document.getElementById('reset-btn');
  const printBtn = document.getElementById('print-btn');
  const copyTreeBtn = document.getElementById('copy-tree-btn');
  const countdownEl = document.getElementById('countdown-text');

  function updateCountdown() {
    const now = new Date();
    const diffMs = DEADLINE.getTime() - now.getTime();
    if (diffMs <= 0) {
      countdownEl.textContent = 'Teslim süresi doldu';
      return;
    }
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
    const days = Math.floor(totalHours / 24);
    const hours = totalHours % 24;
    countdownEl.textContent = `${days} gün ${hours} saat`;
  }

  function updateSummary() {
    let total = 0;
    let done = 0;

    PHASES.forEach((phase) => {
      let phaseDone = 0;
      phase.tasks.forEach((task) => {
        total += 1;
        if (progress[task.id]) {
          done += 1;
          phaseDone += 1;
        }
      });

      const card = document.querySelector(`[data-phase-id="${phase.id}"]`);
      if (card) {
        const pct = Math.round((phaseDone / phase.tasks.length) * 100);
        const fill = card.querySelector('.phase-bar-fill');
        const count = card.querySelector('.phase-count');
        fill.style.width = `${pct}%`;
        count.textContent = `${phaseDone}/${phase.tasks.length}`;
        card.classList.toggle('is-complete', phaseDone === phase.tasks.length);
      }
    });

    const overallPct = total > 0 ? Math.round((done / total) * 100) : 0;
    overallPercentEl.textContent = `${overallPct}%`;
    overallBarEl.style.width = `${overallPct}%`;
    taskCounterEl.textContent = `${done} / ${total} görev tamamlandı`;
  }

  function applyFilter() {
    const items = phasesContainer.querySelectorAll('.task-item');
    items.forEach((item) => {
      const isDone = item.classList.contains('done');
      item.classList.toggle('is-hidden', showOnlyRemaining && isDone);
    });
  }

  function renderPhases() {
    phasesContainer.innerHTML = '';

    PHASES.forEach((phase) => {
      const card = document.createElement('article');
      card.className = 'phase-card';
      card.dataset.phaseId = phase.id;

      const header = document.createElement('div');
      header.className = 'phase-header';
      header.innerHTML = `
        <div class="phase-title-group">
          <span class="phase-badge">${phase.badge}</span>
          <h3 class="phase-title">${phase.title}</h3>
          <span class="phase-dates">${phase.dates}</span>
        </div>
        <div class="phase-progress">
          <div class="phase-bar"><div class="phase-bar-fill" style="width: 0%"></div></div>
          <span class="phase-count">0/${phase.tasks.length}</span>
        </div>
      `;

      const body = document.createElement('div');
      body.className = 'phase-body';

      const goal = document.createElement('p');
      goal.className = 'phase-goal';
      goal.textContent = phase.goal;
      body.appendChild(goal);

      const list = document.createElement('ul');
      list.className = 'task-list';

      phase.tasks.forEach((task) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        const checked = Boolean(progress[task.id]);
        if (checked) li.classList.add('done');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = task.id;
        checkbox.checked = checked;

        checkbox.addEventListener('change', () => {
          progress[task.id] = checkbox.checked;
          li.classList.toggle('done', checkbox.checked);
          saveProgress(progress);
          updateSummary();
          applyFilter();
        });

        const label = document.createElement('label');
        label.className = 'task-label';
        label.htmlFor = task.id;
        label.innerHTML = `
          <span class="task-text">${task.text}</span>
          <span class="task-detail">${task.detail}</span>
        `;

        li.appendChild(checkbox);
        li.appendChild(label);
        list.appendChild(li);
      });

      body.appendChild(list);
      card.appendChild(header);
      card.appendChild(body);
      phasesContainer.appendChild(card);
    });

    updateSummary();
    applyFilter();
  }

  const EXTRAS_STORAGE_KEY = 'ens101_rocket_map_v2_extras';

  const EXTRA_FEATURES = [
    {
      id: 'ex-staging',
      title: 'İki Kademeli Roket Ayrılması (Multi-Stage Separation)',
      category: 'Fizik & Modelleme',
      effort: 'Orta',
      effortClass: 'tag-effort-med',
      desc: '1. kademe yakıtı tükendiğinde boş gövde kütlesi (m_stage1) atılır ve 2. kademe motoru ateşlenir. Yörünge üzerinde ayrılma noktası (MECO / Staging) işaretlenir.',
      tech: 'Tsiolkovsky mantığına uygun ani kütle düşüşü; raporda tek kademeli ve iki kademeli maksimum irtifa karşılaştırması.'
    },
    {
      id: 'ex-maxq',
      title: 'İrtifa Bağımlı Atmosfer Yoğunluğu ve Max-Q İşaretçisi',
      category: 'Aerodinamik',
      effort: 'Düşük',
      effortClass: 'tag-effort-low',
      desc: 'Sabit hava yoğunluğu yerine üstel atmosfer modeli ρ(y) = ρ₀·exp(−y/H) kullanılır. Uçuşta maksimum dinamik basıncın (Max-Q = 0.5·ρ·v²) oluştuğu an tespit edilip yörüngede gösterilir.',
      tech: 'step_rocket.m içine 4 satırlık yoğunluk hesabı ve q_max indeksi; gerçek uzay uçuşu terminolojisiyle güçlü rapor katkısı.'
    },
    {
      id: 'ex-parachute',
      title: 'Paraşüt Açma ve Güvenli İniş (Recovery Phase)',
      category: 'Oyun & Fizik',
      effort: 'Orta',
      effortClass: 'tag-effort-med',
      desc: 'Roket tepe noktasını (apogee) geçip alçalmaya başladığında belirlenen irtifada paraşüt açılır; sürüklenme alanı (A) ve C_d büyür. İniş hızı ≤ 5 m/s ise kurtarma bonusu verilir.',
      tech: 'v_y < 0 ve y < y_deploy koşulunda parametre değişimi; iniş hızına göre hasar/başarı durumu.'
    },
    {
      id: 'ex-telemetry',
      title: 'Uçuş Sonrası Telemetri Paneli ve CSV Dışa Aktarma',
      category: 'Analiz & UI',
      effort: 'Düşük',
      effortClass: 'tag-effort-low',
      desc: 'Uçuş bittiğinde tek tıkla 3’lü mühendislik grafiği açılır: İrtifa(t), Toplam Hız(t) ve G-Kuvveti(t). Ayrıca tüm uçuş verisi tek tuşla .csv olarak kaydedilebilir.',
      tech: 'subplot(3,1,k) ile ayrı analiz penceresi ve writetable / csvwrite ile veri çıktısı.'
    },
    {
      id: 'ex-ghost',
      title: 'Önceki Deneme Hayalet Yörüngesi (Ghost Trajectory)',
      category: 'Oynanabilirlik',
      effort: 'Düşük',
      effortClass: 'tag-effort-low',
      desc: 'Level 2, 4 ve 5’te oyuncunun bir önceki atışı kesikli gri çizgi olarak grafikte kalır. Oyuncu itki veya açıyı güncellediğinde hedefe ne kadar yaklaştığını doğrudan görür.',
      tech: 'Son uçuşun (x, y) dizisini bellekte tutup yeni çizimden önce dashed line (-- ) olarak çizmek.'
    },
    {
      id: 'ex-solver-diff',
      title: 'Canlı Sayısal Çözücü Karşılaştırması (Euler vs RK4)',
      category: 'Sayısal Yöntem',
      effort: 'Orta',
      effortClass: 'tag-effort-med',
      desc: 'Arayüzdeki bir seçenekle aynı fırlatma hem Euler hem RK4 ile eşzamanlı hesaplanıp üst üste çizdirilir; Δt büyütüldüğünde oluşan sayısal sapma canlı gözlenir.',
      tech: 'Sunumda ve %20’lik doğrulama kriterinde jürinin en çok ilgisini çekecek teknik gösterim.'
    },
    {
      id: 'ex-autopilot',
      title: 'Ters Problem Çözücü / Otomatik Nişan Hesaplayıcı',
      category: 'Algoritma',
      effort: 'Yüksek',
      effortClass: 'tag-effort-high',
      desc: 'Verilen hedef irtifa (Level 2) veya sabit hedef koordinatı (Level 4) için gereken yaklaşık itki/açı değerini sayısal kök bulma (bisection / fzero) ile hesaplayan “Mühendislik İpucu” aracı.',
      tech: 'Hedef hata fonksiyonunu minimize eden 15–20 satırlık bisection döngüsü; sunumda canlı demo için ideal.'
    },
    {
      id: 'ex-wind-shear',
      title: 'İrtifa Katmanlı Rüzgâr Profili (Wind Shear)',
      category: 'Çevre Modeli',
      effort: 'Orta',
      effortClass: 'tag-effort-med',
      desc: 'Tek sabit rüzgâr yerine irtifaya göre yön ve şiddet değiştiren katmanlar (ör. 0–250 m hafif rüzgâr, 250 m üstü ters jet akımı) ve eksen kenarında rüzgâr yön okları.',
      tech: 'İrtifa aralığına göre w_x(y) fonksiyonu ve göreceli hız v_rel = v_x − w_x(y) üzerinden sürüklenme hesabı.'
    }
  ];

  const DEFAULT_EXTRAS = {
    'ex-staging': true,
    'ex-parachute': true
  };

  function loadExtras() {
    try {
      const raw = localStorage.getItem(EXTRAS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : { ...DEFAULT_EXTRAS };
    } catch {
      return { ...DEFAULT_EXTRAS };
    }
  }

  function saveExtras(state) {
    try {
      localStorage.setItem(EXTRAS_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Sessizce devam et
    }
  }

  let selectedExtras = loadExtras();
  const extrasContainer = document.getElementById('extras-container');
  const extraCounterEl = document.getElementById('extra-counter');

  function updateExtraCounter() {
    const count = EXTRA_FEATURES.filter((item) => selectedExtras[item.id]).length;
    extraCounterEl.textContent = `${count} özellik seçildi`;
  }

  function renderExtras() {
    if (!extrasContainer) return;
    extrasContainer.innerHTML = '';

    EXTRA_FEATURES.forEach((item) => {
      const isSelected = Boolean(selectedExtras[item.id]);
      const card = document.createElement('article');
      card.className = `extra-card${isSelected ? ' is-selected' : ''}`;

      card.innerHTML = `
        <div class="extra-top">
          <div class="extra-meta">
            <span class="tag">${item.category}</span>
            <span class="tag ${item.effortClass}">Efor: ${item.effort}</span>
          </div>
        </div>
        <h3>${item.title}</h3>
        <p class="extra-desc">${item.desc}</p>
        <p class="extra-tech"><strong>Uygulama Notu:</strong> ${item.tech}</p>
      `;

      const pickLabel = document.createElement('label');
      pickLabel.className = 'extra-pick';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = isSelected;

      const textSpan = document.createElement('span');
      textSpan.textContent = isSelected ? 'Proje kapsamına dahil edildi' : 'Proje kapsamına ekle';

      cb.addEventListener('change', () => {
        selectedExtras[item.id] = cb.checked;
        card.classList.toggle('is-selected', cb.checked);
        textSpan.textContent = cb.checked ? 'Proje kapsamına dahil edildi' : 'Proje kapsamına ekle';
        saveExtras(selectedExtras);
        updateExtraCounter();
      });

      pickLabel.appendChild(cb);
      pickLabel.appendChild(textSpan);
      card.appendChild(pickLabel);
      extrasContainer.appendChild(card);
    });

    updateExtraCounter();
  }

  filterCheckbox.addEventListener('change', () => {
    showOnlyRemaining = filterCheckbox.checked;
    applyFilter();
  });

  resetBtn.addEventListener('click', () => {
    if (!window.confirm('Tüm görev ve ekstra özellik işaretlemelerini sıfırlamak istediğinize emin misiniz?')) {
      return;
    }
    progress = {};
    selectedExtras = {};
    saveProgress(progress);
    saveExtras(selectedExtras);
    renderPhases();
    renderExtras();
  });

  printBtn.addEventListener('click', () => {
    window.print();
  });

  copyTreeBtn.addEventListener('click', async () => {
    const text = document.getElementById('folder-tree').innerText;
    try {
      await navigator.clipboard.writeText(text);
      copyTreeBtn.textContent = 'Kopyalandı';
      setTimeout(() => {
        copyTreeBtn.textContent = 'Yapıyı Kopyala';
      }, 1600);
    } catch {
      copyTreeBtn.textContent = 'Kopyalanamadı';
    }
  });

  renderPhases();
  renderExtras();
  updateCountdown();
  setInterval(updateCountdown, 60000);
})();
