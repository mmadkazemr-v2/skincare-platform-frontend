export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-md px-4 pb-8 pt-4">
      {children}
    </main>
  );
}
