import { open } from '@tauri-apps/plugin-shell';
const ALLOWED = ['steam:', 'com.epicgames.launcher:', 'ms-xbl-multiplayer:'];
(window as any).allplayLaunch = async (uri: string) => {
  const parsed = new URL(uri);
  if (!ALLOWED.includes(parsed.protocol)) throw new Error('Niedozwolony protokół URI');
  if ('__TAURI_INTERNALS__' in window) await open(uri);
  else window.location.href = uri;
};
