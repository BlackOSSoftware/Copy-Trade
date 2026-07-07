"use client";

import dynamic from "next/dynamic";

const AdminPanel = dynamic(() => import("../src/App.jsx"), {
  ssr: false,
  loading: () => (
    <main className="boot-screen">
      <div className="boot-card">
        <span className="pulse-dot" />
        <strong>Starting TradeSetu</strong>
        <p>Connecting execution core and live trade streams.</p>
      </div>
    </main>
  )
});

export default function Page() {
  return <AdminPanel />;
}
