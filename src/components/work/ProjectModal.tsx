import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectItem } from '../../types';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const images =
    project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : project.imageSrc
      ? [project.imageSrc]
      : [];

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div className="relative bg-white rounded-2xl border border-brand-border shadow-elevated w-full max-w-3xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-brand-bg-alt border-b border-brand-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="blue">{project.category}</Badge>
            <span className="text-xs text-brand-slate font-medium hidden sm:inline">
              Verified Project Showcase
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-brand-slate hover:text-brand-navy hover:bg-white border border-transparent hover:border-brand-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Authentic Preview Image Carousel in Browser Mockup */}
          {images.length > 0 && (
            <div className="rounded-xl border border-brand-border/80 overflow-hidden shadow-sm bg-brand-bg-alt">
              <div className="px-4 py-2.5 bg-brand-bg-alt border-b border-brand-border flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="mx-auto text-[11px] text-brand-slate font-mono bg-white px-3 py-0.5 rounded border border-brand-border/60 max-w-[240px] truncate">
                  {project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : `${project.name} Showcase`}
                </div>
                {images.length > 1 && (
                  <span className="text-[11px] font-mono font-semibold text-brand-blue">
                    {activeIndex + 1} / {images.length}
                  </span>
                )}
              </div>

              <div className="relative bg-slate-900/5">
                <img
                  src={images[activeIndex]}
                  alt={`${project.name} screen ${activeIndex + 1}`}
                  className="w-full h-auto max-h-[380px] object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-brand-navy shadow-md hover:bg-white transition-all"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-brand-navy shadow-md hover:bg-white transition-all"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex items-center gap-2 p-2.5 bg-white border-t border-brand-border/70 overflow-x-auto">
                  {images.map((src, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative w-16 h-10 rounded-md overflow-hidden border-2 shrink-0 transition-all ${
                        idx === activeIndex
                          ? 'border-brand-blue ring-1 ring-brand-blue/30'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={src} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div>
            <h3 className="text-2xl font-extrabold text-brand-navy">
              {project.name}
            </h3>
            {project.tagline && (
              <p className="text-sm font-semibold text-brand-blue mt-0.5">
                {project.tagline}
              </p>
            )}
            <p className="text-sm sm:text-base text-brand-slate leading-relaxed mt-3">
              {project.shortSummary}
            </p>
          </div>

          {/* Verified Scope Points */}
          <div className="space-y-2 pt-4 border-t border-brand-border/70">
            <h4 className="text-xs font-bold text-brand-navy uppercase tracking-wider">
              Verified Deliverables:
            </h4>
            <div className="space-y-1.5">
              {project.verifiedDetails.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-slate">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used */}
          <div className="pt-4 border-t border-brand-border/70">
            <h4 className="text-xs font-bold text-brand-navy uppercase tracking-wider mb-2">
              Architecture & Technologies:
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs font-medium text-brand-navy bg-brand-bg-alt px-3 py-1 rounded-md border border-brand-border"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-brand-bg-alt/70 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-brand-slate">
            {project.liveUrl
              ? 'External links open directly in a secure new tab.'
              : 'Interactive showcase captured from live client delivery.'}
          </span>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Button variant="outline" size="sm" onClick={onClose} className="w-full sm:w-auto">
              Close
            </Button>
            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                external
                size="sm"
                variant="primary"
                className="w-full sm:w-auto"
                icon={<ExternalLink className="w-4 h-4" />}
              >
                Open Live Website
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
