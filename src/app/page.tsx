import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        gap: "16px",
      }}
    >
      <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>PM Workshop</h1>
      <p style={{ color: "#6b7280" }}>
        A sandbox for learning Claude Code and the PM harness
      </p>
      <Link
        href="/team"
        style={{
          marginTop: "16px",
          padding: "12px 24px",
          background: "#025f4c",
          color: "#ffffff",
          borderRadius: "8px",
          fontWeight: 500,
        }}
      >
        View the Team
      </Link>
    </main>
  );
}
