import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="vi">
      <body
        style={{
          display: "flex",
          minHeight: "100vh",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <Link href="/vi">Về trang chủ / Back to home</Link>
      </body>
    </html>
  );
}
