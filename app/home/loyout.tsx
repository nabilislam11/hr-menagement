export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header style={{ padding: "20px", backgroundColor: "#f0f0f0" }}>
        <h2>HR Management System</h2>
      </header>
      <main>{children}</main>
      <footer style={{ padding: "20px", backgroundColor: "#f0f0f0" }}>
        <p>© 2026 HR Management</p>
      </footer>
    </div>
  );
}
