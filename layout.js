export const metadata = {
  title: "ADSKILL",
  description: "Marketing Panel",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}