import { Check, Loader, Table2, Ticket, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

// The kinds of request the resume describes handling. Illustrative only.
const QUEUE = [
  { label: "System access", state: "done" },
  { label: "Login issue", state: "done" },
  { label: "Software installation", state: "active" },
  { label: "Application issue", state: "open" },
] as const;

// Which cells of the sheet are tinted, by row then column.
const FILLED = new Set(["0-1", "1-0", "1-3", "2-2", "3-1", "3-4", "4-0", "4-3"]);

/**
 * A support desk drawn in layers: a spreadsheet at the back, a ticket queue
 * in the middle and a monitoring trace in front, tilted in perspective.
 * Purely decorative; it restates nothing a screen reader needs.
 */
export function DeskVisual() {
  return (
    <div aria-hidden className="relative mx-auto h-[25rem] w-full max-w-[32rem] [perspective:1400px] sm:h-[29rem]">
      <div
        className="absolute left-1/2 top-1/2 size-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(138,92,255,0.3),transparent)]"
      />
      <div
        data-desk
        className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(18deg)_rotateZ(-7deg)]"
      >
        {/* Spreadsheet */}
        <div className="card-paper absolute left-[4%] top-[2%] w-[68%] rounded-3xl p-4 [transform:translateZ(-70px)]">
          <div className="flex items-center gap-2.5 text-ink-3">
            <span className="grid size-8 place-items-center rounded-lg bg-azure-500/12 text-azure-600">
              <Table2 size={16} />
            </span>
            <span className="text-[0.8rem] font-semibold text-ink">Data and reports</span>
          </div>
          <div className="mt-4 grid grid-cols-5 gap-1.5">
            {Array.from({ length: 25 }, (_, i) => {
              const key = `${Math.floor(i / 5)}-${i % 5}`;
              return (
                <span
                  key={key}
                  className={cn(
                    "h-5 rounded-[5px]",
                    FILLED.has(key) ? "bg-gradient-to-r from-azure-400/70 to-iris-400/70" : "bg-cloud-100",
                  )}
                />
              );
            })}
          </div>
        </div>

        {/* Ticket queue */}
        <div className="card-paper absolute right-[2%] top-[24%] w-[70%] rounded-3xl p-5 [transform:translateZ(10px)]">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-iris-500/12 text-iris-600">
              <Ticket size={16} />
            </span>
            <span className="text-[0.8rem] font-semibold text-ink">Support queue</span>
          </div>
          <ul className="mt-4 space-y-2.5">
            {QUEUE.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between gap-3 rounded-xl bg-cloud-50 px-3.5 py-2.5"
              >
                <span className="text-[0.82rem] font-medium text-ink-2">{item.label}</span>
                {item.state === "done" ? (
                  <span className="grid size-5 place-items-center rounded-full bg-signal text-night-950">
                    <Check size={12} strokeWidth={3} />
                  </span>
                ) : item.state === "active" ? (
                  <span className="grid size-5 place-items-center rounded-full bg-azure-500 text-white">
                    <Loader size={12} strokeWidth={3} className="animate-spin [animation-duration:2.4s]" />
                  </span>
                ) : (
                  <span className="size-5 rounded-full border-2 border-cloud-300" />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Monitoring trace */}
        <div className="absolute bottom-[3%] left-[0%] w-[58%] rounded-3xl bg-night-900 p-5 text-mist shadow-[0_40px_70px_-30px_rgba(26,22,90,0.75)] [transform:translateZ(90px)]">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2.5 text-[0.8rem] font-semibold">
              <span className="grid size-8 place-items-center rounded-lg bg-white/10">
                <Activity size={16} />
              </span>
              Incident monitoring
            </span>
            <span className="signal-dot" />
          </div>
          <svg viewBox="0 0 200 54" className="mt-4 h-14 w-full" fill="none">
            <path
              d="M0 34 H38 L48 14 L60 46 L72 22 L80 34 H116 L126 8 L140 48 L150 34 H200"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2"
            />
            <path
              d="M0 34 H38 L48 14 L60 46 L72 22 L80 34 H116 L126 8 L140 48 L150 34 H200"
              stroke="url(#desk-trace)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="70 150"
              style={{ animation: "pulse-trace 3.4s linear infinite" }}
            />
            <defs>
              <linearGradient id="desk-trace" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#6f93ff" />
                <stop offset="1" stopColor="#ff7cbb" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}
