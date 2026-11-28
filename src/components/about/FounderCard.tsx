import Image from "next/image";
import { Github, Globe } from "lucide-react";
import { site } from "@/config/site";

/**
 * Founder card. Until the founder supplies a photograph, a monogram placeholder is shown (never a sourced or
 * generated image). Pass `photo` later to swap it in; the fixed aspect ratio prevents layout shift either way.
 */
export function FounderCard({ photo }: { photo?: { src: string; alt: string } }) {
  return (
    <div className="card overflow-hidden">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-brand-navy">
        {photo ? <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 28rem, 100vw" className="object-cover" />
          : (
            <div className="absolute inset-0 grid place-items-center" role="img" aria-label={`${site.founder.name}: photo to be added`}>
              <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_25%_15%,rgb(37_99_235/0.45),transparent_70%),radial-gradient(60%_50%_at_85%_90%,rgb(6_182_212/0.3),transparent_70%),radial-gradient(50%_40%_at_70%_30%,rgb(104_85_232/0.35),transparent_70%)]" aria-hidden="true" />
              <span className="relative font-serif text-[7rem] italic leading-none text-white/90" aria-hidden="true">OL</span>
            </div>
          )}
      </div>
      <div className="p-7 sm:p-8">
        <p className="text-xl font-semibold tracking-[-0.015em] text-head">{site.founder.name}</p>
        <p className="text-sm text-muted">{site.founder.title}</p>
        <dl className="mt-6 space-y-3 text-[0.95rem]">
          <div><dt className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">Education</dt><dd className="text-fg">Computer Science graduate, Amity University, Noida</dd></div>
          <div><dt className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">Experience</dt><dd className="text-fg">Full Stack Web Developer Intern, Maincrafts Technology</dd></div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <a href={site.portfolio} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[2.75rem] items-center gap-2 text-accent hover:underline"><Globe className="h-4 w-4" aria-hidden="true" />Portfolio</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[2.75rem] items-center gap-2 text-accent hover:underline"><Github className="h-4 w-4" aria-hidden="true" />GitHub</a>
        </div>
      </div>
    </div>
  );
}
