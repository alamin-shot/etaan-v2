// Sign-in pages: a calm dark frame in both themes (plan 20 Q6), no console shell.
export default function StaffAuthLayout({ children }: LayoutProps<"/admin">) {
  return (
    <main
      data-theme="dark"
      className="admin-backdrop flex min-h-dvh flex-col justify-center bg-canvas"
    >
      {children}
    </main>
  );
}
