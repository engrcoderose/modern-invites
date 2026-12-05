const links = [["The day", "#the-day"], ["Our families", "#families"], ["Attire", "#attire"], ["RSVP", "#rsvp"]] as const;

export default function Navigation() {
  return <header className="jz-navigation absolute inset-x-0 top-0 z-30 px-4 sm:px-8"><nav aria-label="Invitation sections" className="relative mx-auto flex max-w-5xl items-center justify-between gap-2 py-3 sm:py-5">
    <div className="flex flex-1 items-center justify-start gap-2 sm:gap-7">{links.slice(0,2).map(([label,href]) => <a key={href} href={href} className="flex min-h-11 items-center px-1 text-sm">{label}</a>)}</div>
    <a href="#invitation" aria-label="Jhondy and Zanthya, back to invitation" className="jz-nav-mark hidden min-h-14 items-center px-8 sm:flex">J &amp; Z</a>
    <div className="flex flex-1 items-center justify-end gap-3 sm:gap-7">{links.slice(2).map(([label,href]) => <a key={href} href={href} className="flex min-h-11 items-center px-1 text-sm">{label}</a>)}</div>
  </nav></header>;
}
