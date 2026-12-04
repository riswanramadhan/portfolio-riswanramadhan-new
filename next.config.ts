import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Tidak memakai Vercel Image Optimization. Kuotanya dipakai bersama semua project
    // di akun Hobby; saat habis, request /_next/image gagal dan gambar tampil rusak
    // (tanda tanya di Safari). Ukuran WebP dibuat saat build oleh scripts/image-variants.mjs
    // dan dipilih oleh loader ini. Daftar ukuran harus sama dengan WIDTHS di skrip itu.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [128, 256, 384],
  },
  async headers() {
    return [
      {
        // Nama file berisi hash isi gambar, jadi aman di-cache selamanya.
        source: "/_img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
