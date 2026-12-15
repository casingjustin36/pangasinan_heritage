import Link from "next/link";
import { Logo } from "@/components/atoms/Logo";
import { lines } from "@/lib/stops";

/** O6 Footer. Lines, links and the project note. */
export function Footer() {
  return (
    <footer className="mt-20 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={32} />
            <span className="text-lg font-black">Dalan Pangasinan</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            A heritage line map of Pangasinan. &ldquo;Dalan&rdquo; means road in the Pangasinan language.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">Lines</p>
          <ul className="mt-3 space-y-2 text-sm">
            {lines.map((l) => (
              <li key={l.id} className="text-white/85">
                <span className="font-bold text-white">{l.name}</span> · {l.route}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">Project</p>
          <ul className="mt-3 space-y-1 text-sm">
            <li>
              <Link href="/design-system/" className="inline-flex min-h-[36px] items-center text-white/85 underline-offset-4 hover:text-signal hover:underline">
                Design system
              </Link>
            </li>
            <li>
              <Link href="/credits/" className="inline-flex min-h-[36px] items-center text-white/85 underline-offset-4 hover:text-signal hover:underline">
                Photo credits
              </Link>
            </li>
          </ul>
          <p className="mt-3 text-xs text-white/60">Student project by Justin Casing · Photos from Wikimedia Commons</p>
        </div>
      </div>
    </footer>
  );
}
