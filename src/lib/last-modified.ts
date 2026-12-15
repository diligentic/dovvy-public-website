import { execFileSync } from 'node:child_process';

function git(args: string[]): string | null {
  try {
    return execFileSync('git', args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}

/**
 * Last-modified date for a page, from the source files that make up its
 * content: the latest git commit date, or now when any of those files has
 * uncommitted changes (or is untracked). Returns undefined when git is not
 * available (for example a build from an exported archive), so the sitemap
 * omits the date rather than guessing.
 */
export function lastModified(paths: string[]): Date | undefined {
  const status = git(['status', '--porcelain', '--', ...paths]);
  if (status === null) return undefined;
  if (status.length > 0) return new Date();
  const committed = git(['log', '-1', '--format=%cI', '--', ...paths]);
  return committed ? new Date(committed) : undefined;
}
