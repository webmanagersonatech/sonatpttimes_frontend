/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep old Angular URLs working (bookmarks, shared links)
  async redirects() {
    return [
      { source: "/latest-circulars", destination: "/", permanent: true },
      { source: "/all-circulars/:year/:month", destination: "/archive/:year/:month", permanent: true },
      { source: "/auth/login", destination: "/login", permanent: true },
      { source: "/admin", destination: "/admin/circulars", permanent: false },
      { source: "/admin/add-circular", destination: "/admin/circulars/add", permanent: true },
      { source: "/admin/update-circular/:id", destination: "/admin/circulars/:id", permanent: true },
      { source: "/birthday-bash", destination: "/birthday-wishes", permanent: true },
      { source: "/admin/birthday-bash", destination: "/admin/birthday-wishes", permanent: true },
      { source: "/admin/add-birthday-bash", destination: "/admin/birthday-wishes/add", permanent: true },
      { source: "/admin/birthday-bash/add", destination: "/admin/birthday-wishes/add", permanent: true },
      { source: "/admin/update-birthday-bash/:id", destination: "/admin/birthday-wishes/:id", permanent: true },
      { source: "/admin/birthday-bash/:id", destination: "/admin/birthday-wishes/:id", permanent: true },
    ];
  },
};

module.exports = nextConfig;
