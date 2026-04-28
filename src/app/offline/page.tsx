import Link from "next/link";

export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-md items-center px-4 py-10">
      <section className="w-full rounded-card border border-neutral-200 bg-white p-6 shadow-soft">
        <h1 className="text-h2 text-neutral-900">حالت آفلاین</h1>
        <p className="mt-2 text-body2 text-neutral-600">
          اتصال اینترنت قطع شده است. لطفا بعد از اتصال دوباره، صفحه را به‌روزرسانی کنید.
        </p>
        <div className="mt-5">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-button bg-primary-600 px-4 text-body2 font-medium text-white transition-colors hover:bg-primary-700 active:bg-primary-800"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </section>
    </main>
  );
}
