import MenuItem from "@/components/MenuItem";

const MenuSection = ({ items, expandedItems, onToggleExpand }) => {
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
    <div className="space-y-12" data-testid="menu-items-container">
      {Object.entries(grouped).map(([catId, group]) => (
        <div key={catId}>
          {/* Category Header */}
          <div className="flex items-center gap-4 mb-6">
            <div>
              {group.categorySubtitle && (
                <p className="font-script text-[#D4AF37] text-xl md:text-2xl">
                  {group.categorySubtitle}
                </p>
              )}
              <h3
                className="font-playfair text-[#1A3A3A] text-xl md:text-2xl font-bold"
                data-testid={`category-header-${catId}`}
              >
                {group.categoryLabel}
              </h3>
            </div>
            <div className="flex-1 gold-line" />
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {group.items.map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                isExpanded={expandedItems.has(item.id)}
                onToggle={() => onToggleExpand(item.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MenuSection;
