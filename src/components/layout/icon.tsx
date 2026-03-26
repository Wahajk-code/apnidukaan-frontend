import { cn } from "@/lib/utils/cn";

const icons = {
  search: <path d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />,
  shopping_cart: (
    <>
      <path d="M3 4h2l2.4 10.2a1 1 0 001 .8h7.9a1 1 0 001-.76L21 7H7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      <circle cx="10" cy="19" r="1.4" fill="currentColor" />
      <circle cx="18" cy="19" r="1.4" fill="currentColor" />
    </>
  ),
  account_circle: (
    <>
      <circle cx="12" cy="8" fill="none" r="3.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 20a7 7 0 0114 0" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </>
  ),
  arrow_back: <path d="M19 12H5m6-6l-6 6 6 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />,
  arrow_forward: <path d="M5 12h14m-5-5l5 5-5 5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />,
  home: <path d="M4 11.5L12 5l8 6.5V20a1 1 0 01-1 1h-4.5v-6h-5v6H5a1 1 0 01-1-1v-8.5z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />,
  receipt_long: (
    <>
      <path d="M7 3h10v18l-2-1.5-3 1.5-3-1.5-2 1.5V3z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M9.5 8h5M9.5 12h5M9.5 16h3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" fill="none" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M6 20a6 6 0 0112 0" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </>
  ),
  rocket_launch: (
    <>
      <path d="M13 4c3 0 5 2 5 5 0 4-5 9-9 10 1-4 6-9 10-9z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M9 15l-4 4M8 9L4 5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </>
  ),
  share: (
    <>
      <circle cx="18" cy="5" r="2" fill="currentColor" />
      <circle cx="6" cy="12" r="2" fill="currentColor" />
      <circle cx="18" cy="19" r="2" fill="currentColor" />
      <path d="M8 12l8-6M8 12l8 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  camera: (
    <>
      <path d="M5 8h3l2-2h4l2 2h3v11H5z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <circle cx="12" cy="13.5" fill="none" r="3.2" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  devices: (
    <>
      <rect x="3" y="6" width="11" height="8" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="15.5" y="4" width="5.5" height="12" rx="1.3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 18h3m7.5-1.5h1.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </>
  ),
  battery_charging_full: (
    <>
      <rect x="4" y="7" width="15" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M19 10h1a1 1 0 011 1v2a1 1 0 01-1 1h-1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M11 8l-2 4h3l-1 4 4-6h-3l1-2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
    </>
  ),
  noise_aware: (
    <>
      <path d="M12 5a5 5 0 015 5v5a2 2 0 01-2 2h-1v-7a2 2 0 10-4 0v7H9a2 2 0 01-2-2v-5a5 5 0 015-5z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 10c-1.5 1.5-1.5 2.5 0 4m16-4c1.5 1.5 1.5 2.5 0 4" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </>
  ),
  local_shipping: (
    <>
      <path d="M3 7h11v8H3zM14 10h3l3 3v2h-6z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <circle cx="7.5" cy="17.5" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="17.5" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  star: <path d="M12 3l2.7 5.48 6.05.88-4.38 4.27 1.03 6.02L12 16.8l-5.4 2.85 1.03-6.02L3.25 9.36l6.05-.88L12 3z" fill="currentColor" />,
  favorite: <path d="M12 20.5l-1.45-1.32C5.4 14.5 2 11.42 2 7.62 2 4.54 4.42 2 7.5 2c1.74 0 3.41.81 4.5 2.09C13.09 2.81 14.76 2 16.5 2 19.58 2 22 4.54 22 7.62c0 3.8-3.4 6.88-8.55 11.56L12 20.5z" fill="currentColor" />,
  remove: <path d="M6 12h12" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />,
  add: (
    <>
      <path d="M12 6v12M6 12h12" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </>
  ),
  storefront: (
    <>
      <path d="M4 10l1.5-5h13L20 10v9H4v-9z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M4 10h16M9 19v-5h6v5" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
    </>
  ),
  add_shopping_cart: (
    <>
      <path d="M3 4h2l2.4 10.2a1 1 0 001 .8h7.9a1 1 0 001-.76L21 7H7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      <circle cx="10" cy="19" r="1.4" fill="currentColor" />
      <circle cx="18" cy="19" r="1.4" fill="currentColor" />
      <path d="M12 8v5m-2.5-2.5h5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </>
  ),
  chat_bubble: <path d="M5 6h14v10H9l-4 3V6z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />,
  link: <path d="M10 14l4-4m-6.5 7.5l-2 2a3 3 0 104.24 4.24l2-2m3-10l2-2a3 3 0 10-4.24-4.24l-2 2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />,
  payments: (
    <>
      <rect x="4" y="6" width="16" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 10h16" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  account_balance: (
    <>
      <path d="M4 9l8-4 8 4" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M5 10h14M7 10v7M12 10v7M17 10v7M4 19h16" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  wallet: (
    <>
      <path d="M4 7h14a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2V7z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M4 9V6a2 2 0 012-2h9" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16" cy="13" r="1" fill="currentColor" />
    </>
  ),
  vibration: (
    <>
      <rect x="9" y="4" width="6" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 8l-2 2 2 2m14-4l2 2-2 2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </>
  ),
  check_circle: (
    <>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 12.5l2.5 2.5L16 9.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </>
  ),
  keyboard_arrow_down: <path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />,
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </>
  ),
  shopping_bag: (
    <>
      <path d="M6 8h12l-1 11H7L6 8z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M9 8a3 3 0 016 0" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  inventory_2: (
    <>
      <path d="M5 7h14v13H5z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M9 7V5h6v2M9 12h6" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 100 18h1.5a2.5 2.5 0 000-5H12a1.5 1.5 0 010-3h2a4 4 0 004-4 6 6 0 00-6-6z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <circle cx="7.5" cy="10" r="1" fill="currentColor" />
      <circle cx="9.5" cy="7" r="1" fill="currentColor" />
      <circle cx="13.5" cy="7" r="1" fill="currentColor" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M19.4 15a1 1 0 00.2 1.1l.1.1a2 2 0 01-2.8 2.8l-.1-.1a1 1 0 00-1.1-.2 1 1 0 00-.6.9V21a2 2 0 01-4 0v-.2a1 1 0 00-.7-.9 1 1 0 00-1.1.2l-.1.1a2 2 0 01-2.8-2.8l.1-.1a1 1 0 00.2-1.1 1 1 0 00-.9-.6H3a2 2 0 010-4h.2a1 1 0 00.9-.7 1 1 0 00-.2-1.1l-.1-.1a2 2 0 012.8-2.8l.1.1a1 1 0 001.1.2 1 1 0 00.6-.9V3a2 2 0 014 0v.2a1 1 0 00.7.9 1 1 0 001.1-.2l.1-.1a2 2 0 012.8 2.8l-.1.1a1 1 0 00-.2 1.1 1 1 0 00.9.6H21a2 2 0 010 4h-.2a1 1 0 00-.9.7 1 1 0 00.2 1.1z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
    </>
  ),
  pending_actions: (
    <>
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 8v4l3 2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </>
  ),
  star_rate: <path d="M12 3l2.7 5.48 6.05.88-4.38 4.27 1.03 6.02L12 16.8l-5.4 2.85 1.03-6.02L3.25 9.36l6.05-.88L12 3z" fill="currentColor" />,
  trending_up: <path d="M4 16l6-6 4 4 6-8M14 6h6v6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />,
  delete: (
    <>
      <path d="M5 7h14M9 7V5h6v2M8 7l1 12h6l1-12" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </>
  ),
  add_circle: (
    <>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 8v8M8 12h8" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </>
  ),
  auto_awesome: (
    <>
      <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3zM5 17l.9 2.1L8 20l-2.1.9L5 23l-.9-2.1L2 20l2.1-.9L5 17zm14-2l1.2 2.8L23 19l-2.8 1.2L19 23l-1.2-2.8L15 19l2.8-1.2L19 15z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
    </>
  ),
  check: <path d="M6 12.5l4 4L18 8.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />,
  chevron_right: <path d="M10 7l5 5-5 5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />,
  dashboard: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="13" y="4" width="7" height="4.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="13" y="10.5" width="7" height="9.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  edit: <path d="M4 20l4.5-1 9-9-3.5-3.5-9 9L4 20zm8-11l3.5 3.5" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />,
  verified: (
    <>
      <circle cx="12" cy="12" r="9" fill="currentColor" />
      <path d="M8.5 12.5l2.2 2.2 4.8-5.2" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </>
  ),
  verified_user: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </>
  ),
  expand_more: <path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />,
  local_mall: (
    <>
      <path d="M6 8h12l-1 11H7L6 8z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M9 8V7a3 3 0 016 0v1" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  alternate_email: (
    <>
      <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15 12v-1a3 3 0 10-3 3c1.2 0 2-.4 3-1v1.2a2 2 0 002 2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </>
  ),
  lock: (
    <>
      <rect x="6" y="11" width="12" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 11V8a3 3 0 016 0v3" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </>
  )
} as const;

export const AppIcon = ({ name, className }: { name: keyof typeof icons; className?: string }) => (
  <svg aria-hidden="true" className={cn("h-5 w-5", className)} fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    {icons[name]}
  </svg>
);
