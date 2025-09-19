# Coptic Avatar Project - Template
هذه نسخة قالب مبدئي لمشروع "Coptic Avatar Project" يحتوي على واجهة front-end بسيطة وصفة back-end لرفع ملفات الأفاتار والتعامل مع ChatGPT.

## محتويات القالب
- `frontend/` : موقع ستاتيك (index.html + upload.html) لعرض المشهد ورفع الأفاتار.
- `backend/`  : Express server مع routes للرفع (/api/upload) والـ chat (/api/chat).
- `.gitignore` : تجاهل الملفات المحلية.
- `.env.example` : مثال لمتغيرات البيئة المطلوبة.

## تعليمات سريعة
1. حمّل الملف ZIP وافتحه وفكّه داخل المجلد الذي استنسخت فيه الريبو `coptic-avatar-project`.
2. افتح **Git Bash** داخل المجلد ثم نفّذ:

   ```bash
   git add .
   git commit -m "Add project template"
   git push origin main
   ```
3. عدّل `backend/.env` (أو ضع المتغيرات في منصة النشر) وعيّن `OPENAI_API_KEY=sk-...`.
4. أنشر الـ backend (Render / Vercel / Railway) وحدد مجلد النشر `backend/`، ثم انشر الـ frontend (Netlify / Vercel) بمجلد `frontend/`، أو ارفع `frontend/` عبر Netlify Drop.

## ملاحظات
- لا تضع مفتاح OpenAI في الكود العام — استخدم متغيرات البيئة في خدمة النشر.
- الملفات الكبيرة (GLB) الأفضل رفعها عبر الواجهة `/api/upload` أو استخدام CDN/S3، وتأكد من إعدادات CORS إن استضفت الملفات في خدمة أخرى.
