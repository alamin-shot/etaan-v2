// Sign-in pages: a plain centred frame, no console shell.
export default function StaffAuthLayout({ children }: LayoutProps<"/admin">) {
  return (
    <main className="flex min-h-dvh flex-col justify-center">{children}</main>
  );
}
