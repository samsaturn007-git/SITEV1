const LOCAL_HOSTNAMES = new Set(['localhost', '127.0.0.1', '0.0.0.0']);
const DEFAULT_LOCAL_APP_PORT = 3100;
const LOCAL_APP_PORT_CANDIDATES = Array.from({ length: 10 }, (_, index) => DEFAULT_LOCAL_APP_PORT + index);

function stripTrailingSlash(url) {
  return url.replace(/\/+$/, '');
}

function isLocalHostname(hostname) {
  return LOCAL_HOSTNAMES.has(hostname);
}

function inferConfiguredExternalAppBaseUrl() {
  if (typeof window === 'undefined') {
    return `http://localhost:${DEFAULT_LOCAL_APP_PORT}`;
  }

  const { protocol, hostname, port } = window.location;

  if (isLocalHostname(hostname)) {
    return `${protocol}//${hostname}:${DEFAULT_LOCAL_APP_PORT}`;
  }

  const normalizedHostname = hostname.replace(/^www\./, '');
  const appHostname = normalizedHostname.startsWith('app.')
    ? normalizedHostname
    : `app.${normalizedHostname}`;

  return `${protocol}//${appHostname}${port ? `:${port}` : ''}`;
}

function getConfiguredExternalAppBaseUrl() {
  const configuredAppUrl = stripTrailingSlash(import.meta.env.VITE_APP_URL || '');

  if (!configuredAppUrl) {
    return inferConfiguredExternalAppBaseUrl();
  }

  if (typeof window === 'undefined') {
    return configuredAppUrl;
  }

  try {
    const configuredHostname = new URL(configuredAppUrl).hostname;
    if (isLocalHostname(configuredHostname) && !isLocalHostname(window.location.hostname)) {
      return inferConfiguredExternalAppBaseUrl();
    }
  } catch {
    return inferConfiguredExternalAppBaseUrl();
  }

  return configuredAppUrl;
}

function getCandidatePorts() {
  const configuredBaseUrl = getConfiguredExternalAppBaseUrl();

  try {
    const configuredPort = Number(new URL(configuredBaseUrl).port || DEFAULT_LOCAL_APP_PORT);
    return [configuredPort, ...LOCAL_APP_PORT_CANDIDATES]
      .filter((port, index, ports) => Number.isFinite(port) && ports.indexOf(port) === index);
  } catch {
    return LOCAL_APP_PORT_CANDIDATES;
  }
}

async function probeEquatorApp(baseUrl) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 500);

  try {
    const response = await fetch(`${baseUrl}/api/health`, {
      method: 'GET',
      mode: 'cors',
      cache: 'no-store',
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      return false;
    }

    const payload = await response.json();
    return payload?.app === 'equator';
  } catch {
    return false;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function resolveLocalExternalAppBaseUrl() {
  const { protocol, hostname } = window.location;

  for (const port of getCandidatePorts()) {
    const candidateBaseUrl = `${protocol}//${hostname}:${port}`;
    if (await probeEquatorApp(candidateBaseUrl)) {
      return candidateBaseUrl;
    }
  }

  return getConfiguredExternalAppBaseUrl();
}

export function getAppLoginUrl() {
  return `${getConfiguredExternalAppBaseUrl()}/login`;
}

export async function resolveAppLoginUrl() {
  const configuredBaseUrl = getConfiguredExternalAppBaseUrl();

  if (typeof window === 'undefined' || !isLocalHostname(window.location.hostname)) {
    return `${configuredBaseUrl}/login`;
  }

  const resolvedBaseUrl = await resolveLocalExternalAppBaseUrl();
  return `${resolvedBaseUrl}/login`;
}
