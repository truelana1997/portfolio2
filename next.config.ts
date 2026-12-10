import type { NextConfig } from 'next';
import { basePath } from './lib/basePath';

const nextConfig: NextConfig = {
  // GitHub Pages serves plain files: no Node server, no image optimiser.
  output: 'export',
  images: { unoptimized: true },
  // Empty for a local build and for a user site; the Pages workflow sets
  // NEXT_PUBLIC_BASE_PATH to /<repo> for a project site.
  basePath,
  // Export each route as a directory with its own index.html, so Pages serves
  // it without the .html extension.
  trailingSlash: true
};

export default nextConfig;
