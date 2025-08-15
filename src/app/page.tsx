// app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Hệ thống quản lý máy xét nghiệm
      </h1>
      <p className="mb-4">
        Quản lý danh sách máy, lịch lắp đặt, cảnh báo...
      </p>
      <Link
        href="/machines"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Xem danh sách máy
      </Link>
    </main>
  );
}
