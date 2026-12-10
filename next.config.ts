import type { NextConfig } from "next";

/**
 * GitHub Pages serves project sites from https://<owner>.github.io/<repo>/.
 * When GITHUB_PAGES=true we emit a fully static export with the repo name as
 * the base path, so every asset and route resolves correctly under that URL.
 */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName =
  process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "montra-fintech-platform";
const basePath = isGithubPages ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(isGithubPages
    ? {
        output: "export" as const,
        basePath,
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
