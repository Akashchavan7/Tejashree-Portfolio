import { ArrowUp } from "lucide-react";
import { NAV_LINKS, TOP_HREF } from "@/data/navigation";
import { PROFILE } from "@/data/profile";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-night-950 text-mist-2">
      <div className="container-page flex flex-col gap-8 border-t border-white/10 py-10 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-[0.9rem]">
          © {year} {PROFILE.name}. {PROFILE.title}, {PROFILE.locationShort}.
        </p>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[0.9rem]">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`/#${link.id}`} className="link-draw py-1 transition-colors hover:text-mist">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={TOP_HREF}
          className="group inline-flex items-center gap-3 self-start text-[0.9rem] font-medium text-mist lg:self-auto"
        >
          Back to top
          <span className="grid size-10 place-items-center rounded-full border border-white/15 transition-colors duration-300 group-hover:border-iris-400 group-hover:text-iris-300">
            <ArrowUp
              size={17}
              aria-hidden
              className="transition-transform duration-500 group-hover:-translate-y-0.5"
            />
          </span>
        </a>
      </div>
    </footer>
  );
}
