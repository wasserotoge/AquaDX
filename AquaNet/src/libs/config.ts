import type { ChusanMatchingOption } from "./generalTypes"

/**
 * Normalize a host configured in .env into an absolute origin (+ optional path).
 *
 * `new URL()` rejects anything without a scheme, so a value like `192.168.100.11`
 * would blow up with "Failed to construct 'URL': Invalid URL" on the first request.
 * Values are accepted in these forms:
 *   https://aquadx.net/aqua  ->  used as-is
 *   192.168.100.11:8080      ->  current page protocol is prepended
 *   //example.com            ->  current page protocol is prepended
 *   /aqua                    ->  resolved against the current page origin
 */
function normalizeHost(value: string | undefined, name: string): string {
  const origin = typeof window === 'undefined' ? '' : window.location.origin
  const protocol = typeof window === 'undefined' ? 'https:' : window.location.protocol

  let host = (value ?? '').trim()
  if (!host) {
    console.error(`${name} is not set in .env, falling back to ${origin || 'the current origin'}. ` +
      `Copy .env.example to .env and set ${name} to your AquaDX instance (e.g. http://192.168.100.11).`)
    return origin
  }

  if (host.startsWith('//')) host = protocol + host
  else if (host.startsWith('/')) host = origin + host
  else if (!/^[a-z][a-z0-9+\-.]*:\/\//i.test(host)) host = `${protocol}//${host}`

  // Trailing slashes would produce double slashes since endpoints start with '/'
  return host.replace(/\/+$/, '')
}

export const AQUA_HOST = normalizeHost(import.meta.env.VITE_AQUA_HOST, 'VITE_AQUA_HOST')
export const DATA_HOST = normalizeHost(import.meta.env.VITE_DATA_HOST, 'VITE_DATA_HOST')

// This will be displayed for users to connect from the client
export const AQUA_CONNECTION = import.meta.env.VITE_AQUA_CONNECTION

export const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY
export const DISCORD_INVITE = import.meta.env.VITE_DISCORD_INVITE
export const TELEGRAM_INVITE = import.meta.env.VITE_TELEGRAM_INVITE
export const QQ_INVITE = import.meta.env.VITE_QQ_INVITE
export const GITHUB_REPOSITORY = import.meta.env.VITE_GITHUB_REPOSITORY

// UI
export const FADE_OUT = { duration: 200 }
export const FADE_IN = { delay: 400 }
export const DEFAULT_PFP = '/assets/imgs/no_profile.png'

// Key name for access key scanned from QR code
export const ACCESSCODE_QKEY = import.meta.env.VITE_ACCESSCODE_QKEY || "accesskey"

export const USERBOX_DEFAULT_URL = import.meta.env.VITE_USERBOX_DEFAULT_URL || ""

export const HAS_USERBOX_ASSETS = true

export const DEFAULT_GAME = import.meta.env.VITE_DEFAULT_GAME || "mai2"

// Meow meow meow

// Matching servers
export const CHU3_MATCHINGS: ChusanMatchingOption[] = [
  {
    name: "Yukiotoko",
    ui: "https://yukiotoko.metatable.sh/",
    guide: "https://github.com/MewoLab/AquaDX/blob/v1-dev/docs/chu3-national-matching.md",
    matching: "http://yukiotoko.chara.lol:9004/",
    reflector: "http://yukiotoko.chara.lol:50201/",
    coop: ["Missless", "CozyNet", "GMG"]
  },
  {
    name: "林国对战",
    ui: "https://chu3-match.sega.ink/rooms",
    guide: "https://performai.evilleaker.com/manual/games/chunithm/national_battle/",
    matching: "https://chu3-match.sega.ink/",
    reflector: "http://reflector.naominet.live:18080/",
    coop: ["RinNET", "MysteriaNET"],
  },
]
