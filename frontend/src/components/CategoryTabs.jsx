import { useRef, useEffect } from "react";

const CategoryTabs = ({ categories, activeCategory, onCategoryChange }) => {
  const scrollRef = useRef(null);
  const activeRef = useRef(null);

  useEffect(() => {
    if (activeRef.current && scrollRef.current) {
      const container = scrollRef.current;
      const el = activeRef.current;
      const left = el.offsetLeft - container.offsetWidth / 2 + el.offsetWidth / 2;
      container.scrollTo({ left, behavior: "smooth" });
    }
  }, [activeCategory]);

  return (
    <div
      ref={scrollRef}
      data-testid="category-tabs"
      className="category-scroll flex gap-2 overflow-x-auto pb-2"
    >
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            ref={isActive ? activeRef : null}
            data-testid={`category-tab-${cat.id}`}
            onClick={() => onCategoryChange(cat.id)}
            className={`category-tab font-outfit text-sm px-5 py-2 rounded-full border transition-all duration-200 ${
              isActive
                ? "active border-[#1A3A3A]"
                : "border-[rgba(212,175,55,0.3)] text-[#1A3A3A]"
            }`}
          >
            {cat.name}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryTabs;
