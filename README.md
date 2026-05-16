# ✅ Görev Yöneticisi

React + Vite + Tailwind CSS ile geliştirilmiş TODO uygulaması.
Görevler tarayıcıya kaydedilir, sayfayı kapayıp açsan bile kaybolmaz.

## 🚀 Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda aç: http://localhost:5173

## 📦 Netlify ile Yayına Alma

```bash
npm run build
```

Oluşan `dist/` klasörünü Netlify'a sürükle bırak.

## 📁 Dosya Yapısı

```
src/
├── components/
│   ├── TaskForm.jsx    → Yeni görev ekleme (EKLE)
│   ├── TaskItem.jsx    → Görev satırı (GÜNCELLE + SİL)
│   └── StatsBar.jsx    → İstatistik kartları
├── pages/
│   └── HomePage.jsx    → Ana sayfa, state ve localStorage (LİSTELE)
├── interfaces/
│   └── Task.js         → Görev veri modeli
├── App.jsx
├── main.jsx
└── index.css
```

## ⚡ CRUD İşlemleri

| İşlem | Nerede |
|-------|--------|
| Ekle | TaskForm.jsx |
| Listele | HomePage.jsx |
| Güncelle | TaskItem.jsx |
| Sil | TaskItem.jsx |
