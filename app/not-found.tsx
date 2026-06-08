import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="ar" dir="rtl">
      <body className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 text-center">
        <h1 className="mb-4 text-4xl font-bold text-primary">404</h1>
        <p className="mb-8 text-warm-gray">الصفحة غير موجودة · Page not found</p>
        <Link
          href="/ar"
          className="rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-light"
        >
          العودة للرئيسية · Home
        </Link>
      </body>
    </html>
  );
}
