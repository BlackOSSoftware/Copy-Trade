import "../src/styles.css";

export const metadata = {
  title: "TradeSetu Admin",
  description: "Indian copy trading client console with admin bank account controls."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
