import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import type { SalonConfig, ServiceItem, SiteLabels } from '@/types/salon';
import { mergeLabels } from '@/config/defaultLabels';
import { resolveTheme, type ThemePalette } from '@/config/themes';

export interface SectionRegistryItem {
  id: string;
  navLabel: string;
  number: string;
}

interface SalonContextValue {
  config: SalonConfig;
  labels: SiteLabels;
  palette: ThemePalette;
  headingFont: string;
  bodyFont: string;
  selectedServices: ServiceItem[];
  toggleService: (service: ServiceItem) => void;
  preselectServiceAndScroll: (service: ServiceItem) => void;
  clearSelectedServices: () => void;
  scrollToSection: (id: string) => void;
  pauseScroll: (paused: boolean) => void;
  visibleSections: SectionRegistryItem[];
  getSectionNumber: (id: string) => string;
}

const SalonContext = createContext<SalonContextValue | null>(null);

export function SalonProvider({
  config,
  children,
}: {
  config: SalonConfig;
  children: React.ReactNode;
}) {
  const labels = useMemo(() => mergeLabels(config.labels), [config.labels]);
  const { palette, headingFont, bodyFont } = useMemo(
    () => resolveTheme(config.theme),
    [config.theme],
  );

  const [selectedServices, setSelectedServices] = useState<ServiceItem[]>([]);
  const lenisRef = useRef<Lenis | null>(null);

  // Applique les variables CSS de thème sur <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = palette.preset;
    root.style.setProperty('--theme-bg', palette.bg);
    root.style.setProperty('--theme-surface', palette.surface);
    root.style.setProperty('--theme-surface-elevated', palette.surfaceElevated);
    root.style.setProperty('--theme-fg', palette.fg);
    root.style.setProperty('--theme-muted', palette.muted);
    root.style.setProperty('--theme-accent', palette.accent);
    root.style.setProperty('--theme-on-accent', palette.onAccent);
    root.style.setProperty('--theme-border', palette.border);
    root.style.setProperty('--font-heading', `'${headingFont}'`);
    root.style.setProperty('--font-body', `'${bodyFont}'`);
  }, [palette, headingFont, bodyFont]);

  // Défilement fluide Lenis (désactivé si prefers-reduced-motion)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const pauseScroll = useCallback((paused: boolean) => {
    if (!lenisRef.current) return;
    if (paused) lenisRef.current.stop();
    else lenisRef.current.start();
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenisRef.current && !reduced) {
      lenisRef.current.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const toggleService = useCallback((service: ServiceItem) => {
    setSelectedServices((prev) => {
      const exists = prev.some((item) => item.name === service.name);
      return exists ? prev.filter((item) => item.name !== service.name) : [...prev, service];
    });
  }, []);

  const preselectServiceAndScroll = useCallback(
    (service: ServiceItem) => {
      setSelectedServices((prev) => {
        if (prev.some((item) => item.name === service.name)) return prev;
        return [...prev, service];
      });
      scrollToSection('reservation');
    },
    [scrollToSection],
  );

  const clearSelectedServices = useCallback(() => {
    setSelectedServices([]);
  }, []);

  // Calcule dynamiquement les sections visibles et leur numérotation éditoriale
  const visibleSections = useMemo(() => {
    const hasAbout = Boolean(
      config.identity.description?.trim() ||
        (config.about?.paragraphs && config.about.paragraphs.length > 0),
    );
    const hasServices = config.services.some((cat) => cat.items.length > 0);
    const hasGallery =
      (config.sections.gallery && config.gallery.length > 0) ||
      (config.sections.beforeAfter && (config.beforeAfter?.length ?? 0) > 0);
    const hasTeam = config.sections.team && config.team.length > 0;
    const hasReviews = config.sections.reviews && config.reviews.length > 0;
    const hasFaq = config.sections.faq && config.faq.length > 0;

    const raw: Array<{ id: string; navLabel: string; visible: boolean }> = [
      { id: 'apropos', navLabel: labels.nav.about, visible: hasAbout },
      { id: 'prestations', navLabel: labels.nav.services, visible: hasServices },
      { id: 'galerie', navLabel: labels.nav.gallery, visible: hasGallery },
      { id: 'equipe', navLabel: labels.nav.team, visible: hasTeam },
      { id: 'avis', navLabel: labels.nav.reviews, visible: hasReviews },
      { id: 'reservation', navLabel: labels.nav.booking, visible: true },
      { id: 'infos', navLabel: labels.nav.info, visible: true },
      { id: 'faq', navLabel: labels.nav.faq, visible: hasFaq },
    ];

    return raw
      .filter((item) => item.visible)
      .map((item, idx) => ({
        id: item.id,
        navLabel: item.navLabel,
        number: String(idx + 1).padStart(2, '0'),
      }));
  }, [config, labels.nav]);

  const getSectionNumber = useCallback(
    (id: string) => visibleSections.find((s) => s.id === id)?.number ?? '',
    [visibleSections],
  );

  const value: SalonContextValue = {
    config,
    labels,
    palette,
    headingFont,
    bodyFont,
    selectedServices,
    toggleService,
    preselectServiceAndScroll,
    clearSelectedServices,
    scrollToSection,
    pauseScroll,
    visibleSections,
    getSectionNumber,
  };

  return <SalonContext.Provider value={value}>{children}</SalonContext.Provider>;
}

export function useSalon(): SalonContextValue {
  const ctx = useContext(SalonContext);
  if (!ctx) {
    throw new Error('useSalon doit être utilisé à l’intérieur de SalonProvider.');
  }
  return ctx;
}

