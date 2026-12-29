import { Wifi } from "lucide-react";

/**
 * Original Solarity Credit Union orange contactless debit card artwork
 * filling a 525x225px feature image frame.
 */
export function SolarityDebitCardArt() {
  return (
    <div
      role="img"
      aria-label="Solarity Credit Union orange contactless debit card"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3EADF] via-[#EAE0D5] to-[#DFD4C6]"
    >
      {/* Soft warm background glow */}
      <div
        aria-hidden="true"
        className="absolute -top-10 -left-10 h-44 w-44 rounded-full bg-[#688B58]/25 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-8 -bottom-10 h-48 w-48 rounded-full bg-brand-orange/20 blur-2xl"
      />

      {/* Tilted Solarity CU orange debit card */}
      <div className="relative flex h-[156px] w-[256px] -rotate-[12deg] flex-col justify-between rounded-xl bg-gradient-to-br from-[#FB923C] via-brand-orange to-[#C2410C] p-5 text-white shadow-[0_14px_28px_rgba(15,23,42,0.28)]">
        {/* Metallic chip & contactless wave */}
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-7 w-9 rounded-md border border-amber-200/70 bg-gradient-to-br from-amber-100 via-slate-200 to-amber-200 shadow-inner"
          />
          <Wifi
            className="h-5 w-5 rotate-90 text-white/90"
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </div>

        {/* Solarity CU brand wordmark */}
        <div className="leading-none">
          <p className="text-lg font-extrabold tracking-wide uppercase drop-shadow-xs">
            Solarity
          </p>
          <p className="mt-1 text-[9px] font-semibold tracking-[0.26em] text-white/90 uppercase">
            Credit Union
          </p>
        </div>
      </div>
    </div>
  );
}
