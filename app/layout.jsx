import "./globals.css";

export const metadata = {
  title: "Executive Master Finance Digitale – ESCEN",
  description:
    "Programme, calendrier, frais et candidature à l’Executive Master Finance Digitale de l’ESCEN. Formation en ligne en 12 mois.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600&family=Open+Sans:wght@400;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
