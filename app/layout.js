import "./globals.css";

export const metadata = {
  title: "GLX — Game. List. Xchange.",
  description: "The marketplace built for gamers. Buy and sell PC components, games, and more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}