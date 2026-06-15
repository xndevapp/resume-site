import { IconArrowUpRight, IconGithub, IconTelegram, IconVk } from "./icons";

/**
 * External project link with a domain-aware, decolored icon (all rendered in
 * currentColor / muted, like the GitHub icon). `url` carries no protocol.
 *   github.com/… → GitHub · t.me/… → Telegram · vk.com/… → VK
 *   clanvelt.com → the remote clanvelt favicon, desaturated (cross-origin
 *   <img> loads fine; CSS masks are blocked, so we filter instead of recolor
 *   and we never copy the asset locally) · else → ↗
 */
export function ProjectLink({ url }: { url: string }) {
  let icon = <IconArrowUpRight size={15} />;
  let display = url;

  if (url.includes("github.com")) {
    icon = <IconGithub size={15} />;
    display = url.replace(/^github\.com\//, "");
  } else if (url.includes("t.me")) {
    icon = <IconTelegram size={15} />;
    display = "@" + url.replace(/^t\.me\//, "");
  } else if (url.includes("vk.com")) {
    icon = <IconVk size={15} />;
  } else if (url.includes("clanvelt.com")) {
    icon = (
      <img
        className="link-favicon"
        src="https://clanvelt.com/favicon.svg"
        alt=""
        aria-hidden="true"
        width={15}
        height={15}
      />
    );
  }

  return (
    <a className="proj-link" href={"https://" + url} target="_blank" rel="noopener noreferrer">
      {icon} {display}
    </a>
  );
}
