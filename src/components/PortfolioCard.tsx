import { ArrowUpRight, Monitor } from 'lucide-react';
import { useState } from 'react';
import type { PortfolioConcept } from '../data/agencyData';

interface PortfolioCardProps {
  project: PortfolioConcept;
  onSelect: (project: PortfolioConcept) => void;
}

export function PortfolioCard({ project, onSelect }: PortfolioCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E8E4DC] bg-white transition-colors duration-150 hover:border-[#C8C2B6]">
      <div
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E8E4DC]"
        style={{ backgroundColor: project.accentTone }}
      >
        {project.image && !imageError ? (
          <picture>
            {project.webpImage && <source srcSet={project.webpImage} type="image/webp" />}
            <img
              src={project.image}
              alt={project.imageAlt}
              width={1200}
              height={896}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </picture>
        ) : (
          /* Clean architectural browser mockup for concepts without raster asset */
          <div className="flex h-full w-full flex-col justify-between p-5 sm:p-6">
            <div className="rounded-lg border border-[#D8D3C8] bg-[#FAF8F3] p-4 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-2.5">
                <span className="font-display text-xs font-semibold text-[#202020]">
                  {project.title}
                </span>
                <span className="text-[11px] text-[#777777]">Web Design Concept</span>
              </div>
              <div className="mt-4 space-y-2.5">
                <div className="h-2.5 w-3/4 rounded bg-[#202020]/85" />
                <div className="h-2 w-1/2 rounded bg-[#777777]/35" />
                <div className="mt-4 grid grid-cols-3 gap-2 pt-2">
                  <div className="h-14 rounded border border-[#E8E4DC] bg-white p-2">
                    <div className="h-1.5 w-8 rounded bg-[#202020]/50" />
                    <div className="mt-1.5 h-1.5 w-12 rounded bg-[#777777]/25" />
                  </div>
                  <div className="h-14 rounded border border-[#E8E4DC] bg-white p-2">
                    <div className="h-1.5 w-8 rounded bg-[#202020]/50" />
                    <div className="mt-1.5 h-1.5 w-12 rounded bg-[#777777]/25" />
                  </div>
                  <div className="h-14 rounded border border-[#E8E4DC] bg-white p-2">
                    <div className="h-1.5 w-8 rounded bg-[#202020]/50" />
                    <div className="mt-1.5 h-1.5 w-12 rounded bg-[#777777]/25" />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#555555]">
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Responsive Layout Architecture · PKR Service Scope</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-xs text-[#777777]">
            <span>{project.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{project.conceptLabel}</span>
          </p>
          <h3 className="font-display mt-2 text-xl font-semibold tracking-tight text-[#202020]">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">{project.summary}</p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#E8E4DC] pt-4">
          <span className="text-xs text-[#777777]">{project.scope[0]}</span>
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#202020] transition-colors hover:text-[#555555] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202020]"
          >
            <span>View Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
