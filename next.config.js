/** @type {import('next').NextConfig} */
module.exports = {
  async redirects() {
    return [
      // Organizations used to have their own page; they are now a filter.
      { source: '/issues/:org', destination: '/issues?org=:org', permanent: false },
    ];
  },
};
