interface TabsProps {
  tabs: { id: string; label: string }[]
  activeId: string
  onChange: (id: string) => void
}

/** Small pill tab bar used to filter certificates by category. */
export default function Tabs({ tabs, activeId, onChange }: TabsProps) {
  return (
    <div role="tablist" className="flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const active = tab.id === activeId
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`rounded-lg px-3.5 py-1.5 lg:px-4 lg:py-2 text-sm lg:text-base font-medium transition-colors border ${
              active
                ? 'bg-brand-gradient text-white border-transparent shadow-glow-sm'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
