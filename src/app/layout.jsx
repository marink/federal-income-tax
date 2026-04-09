import ThemeRegistry from "./theme-registry";
import "./globals.css";

export const metadata = {
  title: "Federal Income Tax Calculator",
  description: "The ultimate federal income tax calculator",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
