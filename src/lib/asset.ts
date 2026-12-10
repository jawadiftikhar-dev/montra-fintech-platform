/**
 * Prefixes a public asset path with the deployment base path.
 * `next/image` does not apply `basePath` to unoptimized local sources,
 * so GitHub Pages project deployments need this helper.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  return `${basePath}${path}`;
}
