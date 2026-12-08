import "./globals.css";

export const metadata = {
  title: "Executive Master Finance Digitale – ESCEN",
  description:
    "Programme, calendrier, frais et candidature à l’Executive Master Finance Digitale de l’ESCEN. Formation en ligne en 12 mois.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
