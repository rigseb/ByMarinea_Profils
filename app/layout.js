import "./globals.css";

export const metadata = {
  title: "By Marinea",
  description: "Diagnostic style de personnalité",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}