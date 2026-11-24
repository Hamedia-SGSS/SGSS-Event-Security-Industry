import React from "react";

export type ShieldIconName =
  | "ticket"
  | "crowd"
  | "vip"
  | "alert"
  | "check"
  | "car"
  | "truck"
  | "alcohol"
  | "disputes"
  | "bag"
  | "dispersal"
  | "briefcase"
  | "home"
  | "mic"
  | "festival"
  | "sports"
  | "community"
  | "redcarpet"
  | "fundraiser"
  | "convention"
  | "tent";

interface ShieldIconProps {
  name: ShieldIconName;
  size?: number;
  className?: string;
}

function renderInnerGlyph(name: ShieldIconName) {
  switch (name) {
    case "ticket":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12.5 16.5h15a1 1 0 0 1 1 1v2a1.5 1.5 0 0 0 0 3v2a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-2a1.5 1.5 0 0 0 0-3v-2a1 1 0 0 1 1-1z" />
          <path d="M17.5 16.5v9" strokeDasharray="1.8 1.8" />
        </g>
      );

    case "crowd":
      return (
        <g fill="#ffffff">
          <circle cx="20" cy="16.5" r="2.3" />
          <path d="M15.6 25.5c0-2.4 2-4.2 4.4-4.2s4.4 1.8 4.4 4.2v1H15.6v-1z" />
          <circle cx="13.8" cy="18" r="1.7" opacity="0.85" />
          <path d="M10.8 25.5c0-1.7 1.3-3 3-3 .5 0 1 .1 1.4.3-.6.8-.9 1.7-.9 2.7H10.8z" opacity="0.85" />
          <circle cx="26.2" cy="18" r="1.7" opacity="0.85" />
          <path d="M29.2 25.5h-3.5c0-1-.3-1.9-.9-2.7.4-.2.9-.3 1.4-.3 1.7 0 3 1.3 3 3z" opacity="0.85" />
        </g>
      );

    case "vip":
      return (
        <path
          d="M12.5 24.5l-1.3-6.8 4.6 3.2L20 15l4.2 5.9 4.6-3.2-1.3 6.8H12.5zm0 1.8h15v1.5h-15v-1.5z"
          fill="#ffffff"
        />
      );

    case "alert":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 13.8l7.5 13H12.5l7.5-13z" />
          <path d="M20 18.8v3.5" />
          <circle cx="20" cy="24.5" r="0.6" fill="#ffffff" stroke="none" />
        </g>
      );

    case "check":
      return (
        <path
          d="M14.2 21.3l3.8 3.8 7.8-7.8"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );

    case "car":
      return (
        <g fill="#ffffff">
          <path d="M14.2 19.5l1.3-3.4c.3-.7.9-1.1 1.7-1.1h5.6c.8 0 1.4.4 1.7 1.1l1.3 3.4c.8.3 1.2 1 1.2 1.9v3.6c0 .5-.4.9-.9.9h-.8c-.5 0-.9-.4-.9-.9v-.9H15.6v.9c0 .5-.4.9-.9.9h-.8c-.5 0-.9-.4-.9-.9v-3.6c0-.9.4-1.6 1.2-1.9zm1.8-.3h8l-.9-2.5c-.1-.3-.4-.5-.7-.5h-4.8c-.3 0-.6.2-.7.5l-.9 2.5zm-.6 3.2a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm9.2 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
        </g>
      );

    case "truck":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="11.5" y="16" width="10.5" height="7.5" rx="1" />
          <path d="M22 18.5h4.2l2.3 2.5v2.5H22v-5z" />
          <circle cx="15" cy="25.2" r="1.5" fill="#ffffff" stroke="none" />
          <circle cx="25.2" cy="25.2" r="1.5" fill="#ffffff" stroke="none" />
        </g>
      );

    case "alcohol":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13.5 15h13l-6.5 7.2L13.5 15z" />
          <path d="M20 22.2v5.3" />
          <path d="M16.5 27.5h7" />
        </g>
      );

    case "disputes":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 16.5h11a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5h-6l-3.5 2.5v-2.5H12a1.5 1.5 0 0 1-1.5-1.5v-5a1.5 1.5 0 0 1 1.5-1.5z" />
          <path d="M24.5 19.5h3a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5H26v2l-2.5-2h-2" />
        </g>
      );

    case "bag":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 16.5v-1.2a3 3 0 0 1 6 0v1.2" />
          <rect x="13.5" y="16.5" width="13" height="10.5" rx="2.5" />
          <path d="M16.5 21.5h7" />
        </g>
      );

    case "dispersal":
      return (
        <g fill="#ffffff">
          <circle cx="20.5" cy="14.2" r="1.8" />
          <path d="M19.8 16.8l-3.2 2.2.9 1.3 2-1.3v3.5l-2.8 4.8 1.5.9 2.3-4 2.1 2.2v3h1.7v-3.8l-2-2.2.5-3.2 2.4 1.6.9-1.3-3.6-2.5c-.7-.5-1.9-.7-2.7-.2z" />
        </g>
      );

    case "briefcase":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="12.5" y="17.5" width="15" height="9.5" rx="1.5" />
          <path d="M17 17.5v-1.8a1.2 1.2 0 0 1 1.2-1.2h3.6a1.2 1.2 0 0 1 1.2 1.2v1.8" />
          <path d="M12.5 21.5h15" />
        </g>
      );

    case "home":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12.5 21l7.5-6.5 7.5 6.5" />
          <path d="M14.5 19.5V27h11v-7.5" />
          <path d="M18.2 27v-4.2h3.6V27" />
        </g>
      );

    case "mic":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="17.5" y="13.5" width="5" height="8.5" rx="2.5" />
          <path d="M14.5 19.5a5.5 5.5 0 0 0 11 0" />
          <path d="M20 25v3" />
          <path d="M17 28h6" />
        </g>
      );

    case "festival":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 26.5l8-11.5 8 11.5H12z" />
          <path d="M20 15v-2.2" />
          <path d="M17.5 26.5l2.5-4.5 2.5 4.5" />
        </g>
      );

    case "sports":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15.5 14.5h9v4.5a4.5 4.5 0 0 1-9 0v-4.5z" />
          <path d="M15.5 16h-2.2a1.5 1.5 0 0 0 0 3h2.2" />
          <path d="M24.5 16h2.2a1.5 1.5 0 0 1 0 3h-2.2" />
          <path d="M20 23.5v3.2" />
          <path d="M16.5 26.8h7" />
        </g>
      );

    case "community":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 13.5c-3 0-5.2 2.2-5.2 5 0 2 1.2 3.7 3 4.4V27h4.4v-4.1c1.8-.7 3-2.4 3-4.4 0-2.8-2.2-5-5.2-5z" />
          <path d="M20 27v-7.5" />
          <path d="M17.5 27h5" />
        </g>
      );

    case "redcarpet":
      return (
        <path
          d="M20 13.8l2 4.3 4.7.6-3.4 3.3.9 4.7-4.2-2.3-4.2 2.3.9-4.7-3.4-3.3 4.7-.6 2-4.3z"
          fill="#ffffff"
        />
      );

    case "fundraiser":
      return (
        <path
          d="M20 27.2s-6.5-4-6.5-8.5a3.7 3.7 0 0 1 6.5-2.4 3.7 3.7 0 0 1 6.5 2.4c0 4.5-6.5 8.5-6.5 8.5z"
          fill="#ffffff"
        />
      );

    case "convention":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 18l8-4 8 4H12z" />
          <path d="M14 18v7.5" />
          <path d="M18 18v7.5" />
          <path d="M22 18v7.5" />
          <path d="M26 18v7.5" />
          <path d="M11.5 26.5h17" />
        </g>
      );

    case "tent":
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20l8-5.5 8 5.5" />
          <path d="M13.5 20v6.5" />
          <path d="M26.5 20v6.5" />
          <path d="M12 20h16" />
          <path d="M17.5 26.5l2.5-4 2.5 4" />
        </g>
      );
  }
}

export function ShieldIcon({ name, size = 40, className }: ShieldIconProps) {
  const width = Math.round((size * 40) / 44);
  return (
    <svg
      width={width}
      height={size}
      viewBox="0 0 40 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 2.5L35.2 8.2V21C35.2 31.2 20 41.2 20 41.2C20 41.2 4.8 31.2 4.8 21V8.2L20 2.5Z"
        fill="#13233f"
        stroke="#fecf31"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {renderInnerGlyph(name)}
    </svg>
  );
}
