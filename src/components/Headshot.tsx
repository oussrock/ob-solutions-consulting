/* eslint-disable @next/next/no-img-element */
import { HEADSHOT_SRC } from "@/lib/site";

/** Round headshot when a photo is configured, otherwise the OB monogram. */
export default function Headshot({ size = 56, className = "" }: { size?: number; className?: string }) {
  const style = { width: size, height: size };
  if (HEADSHOT_SRC) {
    return (
      <img
        src={HEADSHOT_SRC}
        alt="Oussama Bousselsal"
        style={style}
        className={`rounded-2xl object-cover flex-shrink-0 shadow-lg shadow-blue-500/25 ${className}`}
      />
    );
  }
  return (
    <div
      style={{ ...style, fontSize: size * 0.32 }}
      className={`rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 text-white font-bold flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/25 ${className}`}
      aria-hidden="true"
    >
      OB
    </div>
  );
}
