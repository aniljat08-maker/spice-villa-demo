import { useState } from "react";
import { X } from "lucide-react";
import { site } from "../data/siteConfig";
import { links } from "../data/links";

export default function DemoBadge() {
  const [show, setShow] = useState(true);
  if (!site.isDemo || !show) return null;
  return (
    <aside className="fixed right-3 top-20 z-30 flex max-w-xs items-start gap-2 rounded-3xl border border-line bg-white p-3 text-sm shadow-lg">
      <a className="font-medium text-[#B45309]" target="_blank" rel="noreferrer"
        href={links.whatsapp(`Mujhe ${site.name} demo jaisi website chahiye.`, site.agencyWhatsapp)}>
        Demo website. We build this for your restaurant. WhatsApp us for a personalized version.
      </a>
      <button onClick={() => setShow(false)} aria-label="Band karein" className="p-1 text-ink"><X size={16} /></button>
    </aside>
  );
}
