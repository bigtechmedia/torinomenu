import { Leaf, Wheat, CircleSlash } from "lucide-react";

const filters = [
  { id: "vegan", label: "Vegan", icon: Leaf, color: "#16a34a" },
  { id: "gluten-free", label: "Gluten-Free", icon: Wheat, color: "#b45309" },
  { id: "nut-free", label: "Nut-Free", icon: CircleSlash, color: "#7c3aed" },
];

const DietaryFilters = ({ activeDietary, onToggle }) => {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-6" data-testid="dietary-filters">
      <span className="font-outfit text-xs text-[#5C7070] uppercase tracking-wider mr-1">
        Dietary:
      </span>
      {filters.map((f) => {
        const isActive = activeDietary.has(f.id);
        const Icon = f.icon;
        return (
          <button
            key={f.id}
            data-testid={`dietary-filter-${f.id}`}
            onClick={() => onToggle(f.id)}
            className={`
              flex items-center gap-1.5 font-outfit text-xs px-3.5 py-1.5 rounded-full
              border transition-all duration-200 cursor-pointer
              ${isActive
                ? "text-white shadow-sm"
                : "text-[#1A3A3A] border-[rgba(212,175,55,0.25)] hover:border-[rgba(212,175,55,0.5)] bg-transparent"
              }
            `}
            style={isActive ? { backgroundColor: f.color, borderColor: f.color } : {}}
          >
            <Icon className="w-3.5 h-3.5" />
            {f.label}
          </button>
        );
      })}
      {activeDietary.size > 0 && (
        <button
          data-testid="dietary-clear-btn"
          onClick={() => onToggle("clear")}
          className="font-outfit text-xs text-[#5C7070] hover:text-[#1A3A3A] underline underline-offset-2 ml-1 transition-colors"
        >
          Clear all
        </button>
      )}
    </div>
  );
};

export default DietaryFilters;
