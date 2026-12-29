export function InstagramIcon({ size = 16 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5"/>
    <circle cx="12" cy="12" r="4.5"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>;
}

export function LinkedInIcon({ size = 16 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="4"/>
    <path d="M8 11v5"/>
    <circle cx="8" cy="8" r="0.9" fill="currentColor" stroke="none"/>
    <path d="M12 16v-5"/>
    <path d="M12 13a2.5 2.5 0 0 1 5 0v3"/>
  </svg>;
}

export function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 21l1.65-3.8A9 9 0 1 1 7.8 19.35L3 21Z"/>
    <path d="M9.5 8.5c.3 2 2.5 4.2 4.5 4.5l1.2-1.2c.3-.3.8-.3 1.1-.1l1.5 1c.3.2.4.7.2 1.1-.6 1.1-1.9 1.7-3.2 1.4-2.8-.6-5.7-3.5-6.3-6.3-.3-1.3.3-2.6 1.4-3.2.4-.2.9-.1 1.1.2l1 1.5c.2.3.2.8-.1 1.1L9.5 8.5Z"/>
  </svg>;
}
