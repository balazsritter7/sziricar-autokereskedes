import { site } from "@/config/site";

export function DemoBanner({ className = "" }: { className?: string }) {
  return (
    <p data-testid="demo-notice" className={`border border-metal/50 bg-graphite px-4 py-3 text-sm leading-6 text-paper ${className}`}>
      {site.demoNotice}
    </p>
  );
}
