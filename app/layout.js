import "./globals.css";

export const metadata = {
  title: "首尔旅游投票地图 | Seoul Vote Map",
  description:
    "Interactive group voting map for Seoul travel planning. Vote on destinations with friends.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh">
      <body>{children}</body>
    </html>
  );
}
