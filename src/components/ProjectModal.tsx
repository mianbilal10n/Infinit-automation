import { Check, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getWhatsAppHref, trackWhatsAppClick } from '../config/siteConfig';
import type { PortfolioConcept } from '../data/agencyData';

interface ProjectModalProps {
  project: PortfolioConcept | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202020]/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#E8E4DC] bg-[#FAF8F3] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-[#777777]">
              <span>{project.category}</span>
              <span aria-hidden="true"> · </span>
              <span>{project.conceptLabel}</span>
            </p>
            <h3
              id="project-modal-title"
              className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-[#202020]"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8E4DC] bg-white text-[#202020] transition-colors hover:bg-[#F6F4EF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {project.image && !imageError && (
          <div className="mt-5 overflow-hidden rounded-lg border border-[#E8E4DC] bg-white">
            <picture>
              {project.webpImage && <source srcSet={project.webpImage} type="image/webp" />}
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1200}
                height={896}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="aspect-[4/3] w-full object-cover"
              />
            </picture>
          </div>
        )}

        <p className="mt-5 text-sm leading-relaxed text-[#333333]">{project.summary}</p>

        <div className="mt-6 rounded-lg border border-[#E8E4DC] bg-white p-5">
          <h4 className="font-display text-sm font-semibold text-[#202020]">
            Included Concept Architecture
          </h4>
          <ul className="mt-3 space-y-2">
            {project.scope.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-[#555555]">
                <Check className="h-4 w-4 shrink-0 text-[#202020]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-[#E8E4DC] pt-3 text-xs text-[#777777]">
            Note: This is an internal Infinit Automation demonstration concept designed to illustrate
            layout direction and enquiry structure for this industry.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#E8E4DC] bg-white px-5 py-2.5 text-sm font-medium text-[#202020] transition-colors hover:bg-[#F6F4EF]"
          >
            Close
          </button>
          <a
            href={getWhatsAppHref(
              `Hello Infinit Automation, I would like to discuss a website like the ${project.title} concept (${project.category}).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick(`project_modal_${project.id}`)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#202020] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#333333] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Inquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
