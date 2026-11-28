import { Play, Youtube } from "lucide-react";
import { site } from "@/config/site";
import { DraftMark } from "../DraftMark";
import { Reveal } from "../Reveal";

/**
 * Static Zenvyq Media feature (Phase B). Links to the verified channel only: no API calls, embeds, thumbnails or
 * video titles. Phase D replaces the illustration with synced videos.
 */
export function MediaFeature() {
  return (
    <section id="media" aria-labelledby="media-h" className="section band scroll-mt-20">
      <div className="wrap">
        <Reveal className="ink relative overflow-hidden rounded-panel border border-line">
          <div className="rule-gradient absolute inset-x-0 top-0" aria-hidden="true" />
          <div className="grid grid-cols-1 items-center gap-10 p-8 sm:p-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16 lg:p-16">
            <div>
              <p className="eyebrow">{site.media.name}</p>
              <DraftMark k="media" className="mb-4" />
              <h2 id="media-h" className="h2">Ideas you can use, <span className="em">on video.</span></h2>
              <p className="lead mt-6">Zenvyq Media is our YouTube channel: practical, plain-English ideas on websites, AI and automation, made for business owners rather than engineers.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={site.media.channelUrl} target="_blank" rel="noopener noreferrer" className="btn-primary"><Youtube className="h-5 w-5" aria-hidden="true" />Watch on YouTube<span className="sr-only"> (opens in a new tab)</span></a>
                <a href={site.media.subscribeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">Subscribe<span className="sr-only"> to {site.media.name} on YouTube (opens in a new tab)</span></a>
              </div>
            </div>
            <div className="relative" aria-hidden="true">
              <div className="aspect-video overflow-hidden rounded-card border border-line bg-band">
                <div className="relative grid h-full place-items-center bg-[radial-gradient(60%_80%_at_30%_20%,rgb(37_99_235/0.35),transparent_70%),radial-gradient(50%_70%_at_80%_90%,rgb(6_182_212/0.25),transparent_70%)]">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 shadow-lift"><Play className="ml-1 h-7 w-7 fill-brand-navy text-brand-navy" /></span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-gradient text-sm font-bold text-white">ZM</span>
                <span><span className="block font-semibold text-head">{site.media.name}</span><span className="block text-sm text-muted">@zenvyq-media</span></span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
