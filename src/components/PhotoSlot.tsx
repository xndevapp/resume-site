import { useState } from "react";

/**
 * Portrait slot. `src` comes from the token-gated backend (/api/photo) — shown
 * only when a valid token unlocked it. Falls back to a striped placeholder when
 * there's no photo / no access / load error.
 */
export function PhotoSlot({ caption, src }: { caption: string; src?: string | null }) {
  const [failed, setFailed] = useState(false);
  const show = !!src && !failed;
  return (
    <div className="photo-frame">
      <div className="photo-slot photo-ph">
        {show ? (
          <img src={src!} alt="" onError={() => setFailed(true)} />
        ) : (
          <span className="ph-cap">{caption}</span>
        )}
      </div>
    </div>
  );
}
