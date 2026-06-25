/** @type {import('next').NextConfig} */
const nextConfig = {
  // better-sqlite3 is a native module — must be loaded as an external on the server,
  // not bundled by Next.js / Turbopack. Without this, dev server throws
  // "Module not found: Can't resolve 'better-sqlite3'" or native node errors.
  experimental: {
    serverComponentsExternalPackages: ["better-sqlite3"],
  },
  // Skills 目录直接以静态文件读，不走 webpack 处理（fs.readFile 在 server side）
  // 这里不需要额外配置；保留 serverExternalPackages 兼容字段
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;