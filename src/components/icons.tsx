/* Icons — minimal line set. */
import type { CSSProperties, ReactNode } from "react";

interface IcProps {
  d?: string;
  size?: number;
  sw?: number | string;
  fill?: string;
  children?: ReactNode;
  vb?: string;
  style?: CSSProperties;
}

const Ic = ({ d, size = 18, sw = 1.6, fill, children, vb = "0 0 24 24", style }: IcProps) => (
  <svg
    width={size}
    height={size}
    viewBox={vb}
    fill={fill || "none"}
    stroke={fill ? "none" : "currentColor"}
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={{ display: "block", ...style }}
  >
    {d ? <path d={d} /> : children}
  </svg>
);

export type IconProps = Omit<IcProps, "d" | "children" | "vb">;

export const IconSun = (p: IconProps) => (
  <Ic {...p}>
    <g>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" />
    </g>
  </Ic>
);
export const IconMoon = (p: IconProps) => <Ic {...p} d="M20 14.5A8 8 0 1 1 9.5 4a6.3 6.3 0 0 0 10.5 10.5Z" />;
export const IconChevron = (p: IconProps) => <Ic {...p} d="M6 9l6 6 6-6" />;
export const IconDownload = (p: IconProps) => (
  <Ic {...p}><g><path d="M12 3v12" /><path d="M7 11l5 5 5-5" /><path d="M4 21h16" /></g></Ic>
);
export const IconCopy = (p: IconProps) => (
  <Ic {...p}><g><rect x="9" y="9" width="11" height="11" rx="2.4" /><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5V4.5A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" /></g></Ic>
);
export const IconCheck = (p: IconProps) => <Ic {...p} d="M4.5 12.5l5 5 10-11" />;
export const IconClose = (p: IconProps) => <Ic {...p} d="M6 6l12 12M18 6L6 18" />;
export const IconArrowRight = (p: IconProps) => (
  <Ic {...p}><g><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></g></Ic>
);
export const IconArrowLeft = (p: IconProps) => (
  <Ic {...p}><g><path d="M19 12H5" /><path d="M11 6l-6 6 6 6" /></g></Ic>
);
export const IconArrowUpRight = (p: IconProps) => (
  <Ic {...p}><g><path d="M7 17L17 7" /><path d="M8 7h9v9" /></g></Ic>
);
export const IconMail = (p: IconProps) => (
  <Ic {...p}><g><rect x="3" y="5" width="18" height="14" rx="2.4" /><path d="M4 7l8 6 8-6" /></g></Ic>
);
export const IconPhone = (p: IconProps) => (
  <Ic {...p} d="M6.5 3h3l1.5 5-2 1.4a13 13 0 0 0 5.6 5.6l1.4-2 5 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3Z" />
);
export const IconGithub = (p: IconProps) => (
  <Ic {...p} sw={0} fill="currentColor">
    <path d="M12 2.2A10 10 0 0 0 8.8 21.7c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2.2Z" />
  </Ic>
);
export const IconTelegram = (p: IconProps) => (
  <Ic {...p} sw={0} fill="currentColor">
    <path d="M21.8 4.3 18.5 20c-.2 1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.3-.1-.5-.6-.2L6 14.2l-4.8-1.5c-1-.3-1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.3 1.3Z" />
  </Ic>
);
export const IconVk = (p: IconProps) => (
  <Ic {...p} sw={0} fill="currentColor">
    <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.68 2 15.07 2Zm3.15 14.27h-1.46c-.55 0-.72-.45-1.71-1.44-.86-.83-1.24-.94-1.45-.94-.3 0-.39.08-.39.49v1.31c0 .35-.11.56-1.04.56-1.54 0-3.24-.93-4.44-2.66C5.97 11.39 5.49 9.5 5.49 9.11c0-.21.08-.4.49-.4h1.46c.37 0 .51.17.65.56.72 2.08 1.92 3.9 2.42 3.9.19 0 .27-.08.27-.55v-2.15c-.06-.99-.58-1.07-.58-1.42 0-.17.14-.34.37-.34h2.29c.31 0 .42.17.42.54v3.09c0 .31.14.42.23.42.19 0 .34-.11.68-.45 1.05-1.18 1.8-3 1.8-3 .1-.21.27-.4.64-.4h1.46c.44 0 .53.23.44.54-.18.85-1.97 3.38-1.97 3.38-.16.25-.22.37 0 .65.16.21.69.66 1.04 1.07.65.74 1.14 1.36 1.27 1.79.14.42-.08.64-.51.64Z" />
  </Ic>
);
export const IconLeetcode = (p: IconProps) => (
  <Ic {...p}><g><path d="M14.5 4l-7 7 5.5 5.5" /><path d="M9.5 11.5h8" /><path d="M13 18.5l-2.5 1.5" /></g></Ic>
);
export const IconLink = (p: IconProps) => (
  <Ic {...p}><g><path d="M9.5 14.5l5-5" /><path d="M13 7l1-1a3.5 3.5 0 0 1 5 5l-1 1" /><path d="M11 17l-1 1a3.5 3.5 0 0 1-5-5l1-1" /></g></Ic>
);
export const IconDoc = (p: IconProps) => (
  <Ic {...p}><g><path d="M6 3h7l5 5v13H6V3Z" /><path d="M13 3v5h5" /><path d="M9 13h6M9 16.5h6" /></g></Ic>
);
export const IconGlobe = (p: IconProps) => (
  <Ic {...p}><g><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" /></g></Ic>
);
