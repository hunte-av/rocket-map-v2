# ENS101 — Rocket Map v2 (Proje Yol Haritası)

MATLAB / GNU Octave ile geliştirilecek **ENS101 Final Projesi (Rocket Simulation Game)** için **v2** mühendislik yol haritası. Temel 5 seviyeye ek olarak **İki Kademeli Roket Ayrılması (Multi-Stage Separation)** ve **Paraşüt Açma / Güvenli İniş (Recovery Phase)** modüllerini içerir.

- **Canlı Yol Haritası Sitesi (v2):** https://hunte-av.github.io/rocket-map-v2/
- **Detaylı Markdown Yol Haritası:** [`ROADMAP.md`](ROADMAP.md)
- **Teslim Tarihi:** 8 Ocak 2027, 17:00

## İçerik

- `index.html`, `styles.css`, `app.js` — Derleme gerektirmeyen, mat mühendislik dokümanı tasarımında, `localStorage` görev takipli statik yol haritası sitesi.
- `ROADMAP.md` — Faz 0 – Faz 6 görevleri, fizik denklemleri ve v2 kapsamı (Kademe Ayrılması + Paraşüt Kurtarma).

## Yerel Önizleme

```bash
python3 -m http.server 8000
```
