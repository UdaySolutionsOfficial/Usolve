import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PROJECTS_DATA } from '../data/projects';
import { SectionHeading } from '../components/common/SectionHeading';
import { ProjectCard } from '../components/work/ProjectCard';
import { ProjectModal } from '../components/work/ProjectModal';
import { CtaSection } from '../components/home/CtaSection';
import { SEO } from '../components/common/SEO';
import { ROUTE_SEO, getSiteUrl } from '../utils/seo';
import { ProjectItem } from '../types';
import { cn } from '../utils/cn';
import { M } from '../components/common/HexagonalVault';

export const WorkPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<'all' | 'apps' | 'fitness' | 'retail' | 'archive'>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const targetProjectId = searchParams.get('project');

  // Auto-scroll to project if requested via URL query, e.g. /work?project=diyasnduas
  useEffect(() => {
    if (targetProjectId) {
      const el = document.getElementById(targetProjectId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);
      }
    }
  }, [targetProjectId]);

  const filterButtons = [
    { id: 'all', label: `All Projects (${PROJECTS_DATA.length})` },
    { id: 'apps', label: 'Web Apps, Education & 3D' },
    { id: 'fitness', label: 'Fitness & Gyms' },
    { id: 'retail', label: 'Retail & Dining' },
    { id: 'archive', label: 'Studio Archive' },
  ];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'apps') {
      return (
        project.id === 'infotech-computers' ||
        project.id === '3d-wedding-website' ||
        project.id === 'surya-school-bus-tracking' ||
        project.category.toLowerCase().includes('app') ||
        project.category.toLowerCase().includes('systems') ||
        project.category.toLowerCase().includes('3d')
      );
    }
    if (activeFilter === 'fitness') {
      return project.id === 'sn-olympia-fitness-gym' || project.id === 'ds-fitness-zone';
    }
    if (activeFilter === 'retail') {
      return (
        project.id === 'diyasnduas' ||
        project.id === 'priyanka-jewellery' ||
        project.id === 'rio-unlimited-restaurant'
      );
    }
    if (activeFilter === 'archive') {
      return project.id === 'uday-solutions-portfolio';
    }
    return true;
  });

  const siteUrl = getSiteUrl();
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'USolve Project Portfolio',
    description: ROUTE_SEO.work.description,
    url: `${siteUrl}/work`,
    hasPart: PROJECTS_DATA.map((p) => ({
      '@type': 'CreativeWork',
      name: p.name,
      description: p.shortSummary,
      url: p.liveUrl || `${siteUrl}/work?project=${p.id}`,
    })),
  };

  return (
    <div>
      <SEO
        title={ROUTE_SEO.work.title}
        description={ROUTE_SEO.work.description}
        path={ROUTE_SEO.work.path}
        ogImage={ROUTE_SEO.work.ogImage}
        keywords={ROUTE_SEO.work.keywords}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Works', path: '/work' },
        ]}
        structuredData={structuredData}
      />

      {/* Work Page Hero with Interactive Hexagonal Vault */}
      <section className="relative overflow-hidden pt-12 pb-16 bg-[#fbfbfb] border-b border-brand-border/70">
        {/* React Bits Pro Hexagonal Vault Interactive Background */}
        <div className="absolute inset-0 z-0 pointer-events-auto">
          <M
            colors={["#8bf3ff", "#8ca3ff"]}
            backgroundColor={"#fbfbfb"}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 pointer-events-none">
          <div className="pointer-events-auto">
            <SectionHeading
              eyebrow="Portfolio of Verified Solutions"
              title="Real Projects Delivered for Real Clients"
              description="Explore our verified portfolio of live websites, web applications, and digital systems. Every project below is linked to its genuine live deployment with authentic preview captures and grounded scope descriptions."
              className="mb-8"
            />

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {filterButtons.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setActiveFilter(btn.id as any)}
                  className={cn(
                    'px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue shadow-2xs',
                    activeFilter === btn.id
                      ? 'bg-brand-blue text-white border-brand-blue shadow-sm'
                      : 'bg-white/90 backdrop-blur-xs text-brand-slate border-brand-border hover:bg-white hover:text-brand-navy'
                  )}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 sm:py-20 bg-brand-bg-alt/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} id={project.id} className="h-full">
                <ProjectCard
                  project={project}
                  defaultOpen={targetProjectId === project.id}
                  onOpenDetails={(p) => setSelectedProject(p)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reusable Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CtaSection />
    </div>
  );
};
