import MenuItem from "@/components/MenuItem";
import categoryImages from "@/data/categoryImages";

const CategoryBanner = ({ catId, label, subtitle }) => {
  const img = categoryImages[catId];
  if (!img) return null;

  return (
    <div
      className="relative w-full h-44 md:h-56 rounded-2xl overflow-hidden mb-6"
      data-testid={`category-banner-${catId}`}
    >
      <img
        src={img.url}
        alt={img.alt}
        className="w-full h-full object-cover"
        loading="lazy"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A3A3A]/85 via-[#1A3A3A]/60 to-transparent" />

      {/* Text Content */}
      <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-10">
        {subtitle && (
          <p className="font-script text-[#D4AF37] text-2xl md:text-3xl mb-1 drop-shadow-sm">
            {subtitle}
          </p>
        )}
        <h3 className="font-playfair text-[#FDFBF7] text-2xl md:text-3xl font-bold tracking-tight drop-shadow-sm">
          {label}
        </h3>
        <div className="w-16 h-[2px] bg-[#D4AF37] mt-3 rounded-full" />
      </div>
    </div>
  );
};

const MenuSection = ({ items, expandedItems, onToggleExpand, highlightedItem, setItemRef }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-16" data-testid="no-results">
        <p className="font-playfair text-[#1A3A3A] text-xl mb-2">No items found</p>
        <p className="font-outfit text-[#5C7070] text-sm">
          Try adjusting your search or selecting a different category.
        </p>
      </div>
    );
  }

  // Group items by category for display
  const grouped = items.reduce((acc, item) => {
    const key = item.category;
    if (!acc[key]) {
      acc[key] = {
        categoryLabel: item.categoryLabel,
        categorySubtitle: item.categorySectionTitle || "",
        items: [],
      };
    }
    acc[key].items.push(item);
    return acc;
  }, {});

  return (
    <div className="space-y-14" data-testid="menu-items-container">
      {Object.entries(grouped).map(([catId, group]) => (
        <div key={catId}>
          {/* Category Banner with Photo */}
          <CategoryBanner
            catId={catId}
            label={group.categoryLabel}
            subtitle={group.categorySubtitle}
          />

          {/* Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {group.items.map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                isExpanded={expandedItems.has(item.id)}
                onToggle={() => onToggleExpand(item.id)}
                isHighlighted={highlightedItem === item.id}
                itemRef={(el) => setItemRef(item.id, el)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MenuSection;
