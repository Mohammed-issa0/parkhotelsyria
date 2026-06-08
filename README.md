# فندق الحديقة | The Park Hotel

موقع تعريفي احترافي ثنائي اللغة (عربي/إنجليزي) لفندق الحديقة في حلب، سوريا.

## المميزات

- ثنائي اللغة (عربي RTL / إنجليزي LTR)
- خط Cairo
- تصميم متجاوب mobile-first
- انيميشن احترافي (Framer Motion)
- نموذج حجز عبر واتساب والبريد
- SEO مع Open Graph و JSON-LD

## التشغيل

```bash
npm install
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000)

## تنزيل صور Google Places

1. انسخ `.env.example` إلى `.env`
2. أضف مفتاح Google Places API من [Google Cloud Console](https://console.cloud.google.com/)
3. فعّل **Places API** و **Places Photos API**
4. شغّل:

```bash
npm run download-photos
```

الصور تُحفظ في `public/hotel-images/`. بدون المفتاح، يستخدم الموقع صور fallback تلقائياً.

## البناء للإنتاج

```bash
npm run build
npm start
```

## الصفحات

| المسار | الوصف |
|--------|-------|
| `/ar` | الرئيسية (عربي) |
| `/en` | الرئيسية (إنجليزي) |
| `/ar/rooms` | الغرف |
| `/ar/gallery` | المعرض |
| `/ar/about` | من نحن |
| `/ar/contact` | التواصل والحجز |
