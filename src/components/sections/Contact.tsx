import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { INTERESTS, PROFILE } from "@/data/profile";
import { CopyButton } from "@/components/ui/CopyButton";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="grain relative z-10 overflow-hidden bg-night-950 text-mist"
    >
      <div aria-hidden className="absolute inset-0">
        <div className="aurora left-[8%] top-[-30%] size-[46vw] min-h-[22rem] min-w-[22rem] bg-azure-600" />
        <div
          className="aurora bottom-[-40%] right-[-6%] size-[44vw] min-h-[22rem] min-w-[22rem] bg-magenta-600 opacity-40"
          style={{ animationDelay: "-12s" }}
        />
        <div
          className="aurora left-[44%] top-[26%] size-[30vw] min-h-[16rem] min-w-[16rem] bg-iris-600"
          style={{ animationDelay: "-6s" }}
        />
      </div>

      <div className="container-page section-y relative">
        <Reveal>
          <p className="t-eyebrow flex items-center gap-3 text-mist-3">
            <span className="text-iris-300">06</span>
            <span aria-hidden className="h-px w-10 bg-white/20" />
            Contact
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2
            id="contact-title"
            className="t-display mt-7 text-[clamp(2.6rem,6.4vw,6.5rem)] leading-[0.86] text-white"
          >
            Let&rsquo;s <span className="text-brand">talk</span>
            <span className="text-magenta-500">.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="t-lead mt-8 max-w-[40rem] text-mist-2">{INTERESTS.contactLine}</p>
        </Reveal>

        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          <li>
            <Reveal delay={0.05} x={48} className="h-full">
              <div className="glass group flex h-full flex-col rounded-[1.75rem] p-6 transition-[border-color] duration-500 hover:border-white/40 md:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-azure-400 to-azure-600 text-white">
                    <Mail size={21} aria-hidden />
                  </span>
                  <CopyButton value={PROFILE.email} label="email address" />
                </div>
                <p className="t-eyebrow mt-8 text-mist-3">Email</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="link-draw mt-2 self-start break-all text-[clamp(1rem,1.2vw,1.15rem)] font-semibold text-white"
                >
                  {PROFILE.email}
                </a>
              </div>
            </Reveal>
          </li>

          <li>
            <Reveal delay={0.13} x={48} className="h-full">
              <div className="glass group flex h-full flex-col rounded-[1.75rem] p-6 transition-[border-color] duration-500 hover:border-white/40 md:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-iris-400 to-iris-600 text-white">
                    <Phone size={21} aria-hidden />
                  </span>
                  <CopyButton value={PROFILE.phoneDisplay} label="phone number" />
                </div>
                <p className="t-eyebrow mt-8 text-mist-3">Phone</p>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="link-draw mt-2 self-start text-[clamp(1rem,1.2vw,1.15rem)] font-semibold text-white"
                >
                  {PROFILE.phoneDisplay}
                </a>
              </div>
            </Reveal>
          </li>

          <li>
            <Reveal delay={0.21} x={48} className="h-full">
              <div className="glass flex h-full flex-col rounded-[1.75rem] p-6 md:p-8">
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-magenta-400 to-magenta-600 text-white">
                  <MapPin size={21} aria-hidden />
                </span>
                <p className="t-eyebrow mt-8 text-mist-3">Location</p>
                <p className="mt-2 text-[clamp(1rem,1.2vw,1.15rem)] font-semibold text-white">
                  {PROFILE.location}
                </p>
              </div>
            </Reveal>
          </li>
        </ul>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Magnetic className="w-full sm:w-auto">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-brand group w-full sm:w-auto">
                Send an email
                <span className="btn-badge bg-white text-azure-600 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <ArrowUpRight size={16} aria-hidden strokeWidth={2.5} />
                </span>
              </a>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <a href={`tel:${PROFILE.phone}`} className="btn btn-glass group w-full sm:w-auto">
                Call {PROFILE.phoneDisplay}
                <span className="btn-badge bg-white/15 text-white">
                  <Phone size={14} aria-hidden strokeWidth={2.5} />
                </span>
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
