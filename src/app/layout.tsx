import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Ayah",
  description: "Verset du Coran quotidien PWA",
  themeColor: "#00a896",
  appleWebApp: { title: "Daily Ayah", statusBarStyle: "default" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js');
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
