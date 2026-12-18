/**
 * app.config.ts: dynamic Expo config layered on top of app.json.
 *
 * Sets the Expo account owner (and EAS project ID) per developer instead of
 * hard-coding the original tutorial author's account. Static settings (name,
 * icons, plugins, etc.) stay in app.json, which Expo passes in as `config`.
 * See https://docs.expo.dev/workflow/configuration/#dynamic-configuration
 *
 * Owner precedence:
 *   1. EXPO_OWNER environment variable
 *   2. user from the git origin URL (e.g., user101 for https://github.com/user101/macrozone)
 *   3. "owner" from app.json
 *
 * EAS project ID precedence:
 *   1. EAS_PROJECT_ID environment variable
 *   2. extra.eas.projectId from app.json, but only when the owner is unchanged:
 *      a project ID belongs to a single Expo account, and EAS rejects a mismatch.
 *
 * App version: taken from package.json (the single source; bump it with
 * `npm version patch|minor|major --no-git-tag-version`), overriding app.json.
 *
 * Values in app.json starting with "TODO" (e.g., "TODO-EAS-id", "TODO-project-id")
 * are placeholders and treated as unset.
 *
 * Notes:
 * - The owner must be an Expo account name, so the git remote user only works
 *   when it matches your Expo username (otherwise set EXPO_OWNER).
 * - With a new owner, run `eas init` under that account to create a project,
 *   then set EAS_PROJECT_ID (or record owner and projectId in app.json).
 * - Local builds (expo prebuild, gradlew, expo run:ios) and local notifications
 *   don't use owner or projectId; only EAS services and push tokens do.
 * - Set APP_CONFIG_DEBUG=1 to trace the resolved values.
 *
 * ## NOTE: created via Claude Code (Opus 5.5)
 */

// note: this file runs in Node (not the app); expo/tsconfig.base doesn't load Node types
/// <reference types="node" />
import { execSync } from 'child_process';
import type { ConfigContext, ExpoConfig } from 'expo/config';
import pkg from './package.json';

const DEBUG = Boolean(process.env.APP_CONFIG_DEBUG);

/**
 * Return the user (or organization) from the git origin URL, or undefined.
 * Handles https://host/user/repo(.git) and git@host:user/repo(.git) forms.
 */
function getGitRemoteUser(): string | undefined {
  let user: string | undefined;
  try {
    const url = execSync('git config --get remote.origin.url', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    user = url.match(/^(?:[a-z+]+:\/\/)?(?:[^@/]+@)?[^/:]+[:/]([^/]+)\/[^/]+?(?:\.git)?\/?$/)?.[1];
    if (DEBUG) console.log(`[app.config] git origin ${url} => user ${user}`);
  } catch {
    // Not a git checkout (e.g., an EAS cloud build without .git): fall back to app.json
    if (DEBUG) console.log('[app.config] no git origin found');
  }
  return user;
}

/** Return value unless it is a TODO placeholder (e.g., "TODO-EAS-id" in app.json). */
function unlessPlaceholder(value: string | undefined): string | undefined {
  return value?.startsWith('TODO') ? undefined : value;
}

/** Expo config resolver: app.json values with owner and projectId set per developer. */
export default ({ config }: ConfigContext): ExpoConfig => {
  // note: app.json placeholders are treated as unset, so they never reach EAS
  // ## OLD: const baseOwner = config.owner;
  const baseOwner = unlessPlaceholder(config.owner);
  const owner = process.env.EXPO_OWNER || getGitRemoteUser() || baseOwner;
  // ## OLD: const baseProjectId = config.extra?.eas?.projectId;
  const baseProjectId = unlessPlaceholder(config.extra?.eas?.projectId);
  const projectId = process.env.EAS_PROJECT_ID || (owner === baseOwner ? baseProjectId : undefined);
  // Use the package.json version so it only needs to be set in one place
  const version = pkg.version;
  if (DEBUG) console.log(`[app.config] version=${version} (app.json: ${config.version})`);
  if (DEBUG) console.log(`[app.config] owner=${owner} (app.json: ${baseOwner}); projectId=${projectId}`);

  const result = {
    ...config,
    version,
    owner,
    extra: { ...config.extra, eas: { ...config.extra?.eas, projectId } },
  } as ExpoConfig;
  return result;
};
