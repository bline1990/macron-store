import "./globals.css";
import { GlobalLoaderProvider } from "@/_components/ui/GlobalLoaderProvider";

export const metadata = {
  title: "Fundus Sport | Macron Store",
  description: "Fundus Sport Store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col overflow-x-hidden">
        <GlobalLoaderProvider>{children}</GlobalLoaderProvider>
      </body>
    </html>
  );
}
//https://youtu.be/k9M4fixmqcg
