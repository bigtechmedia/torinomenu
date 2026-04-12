import { Eye, EyeOff, Flame, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MenuItem = ({ item, isExpanded, onToggle }) => {
  return (
    <div
      className="animate-fade-slide-up"
      data-testid={`menu-item-${item.id}`}
    >
      {/* Main Card */}
      <div className="menu-card rounded-xl p-5 md:p-6">
        <div className="flex items-start justify-between gap-3">
          {/* Left: Name + Description */}
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2 flex-wrap">
              <h3 className="font-playfair text-[#1A3A3A] text-base md:text-lg font-semibold leading-snug">
                {item.name}
              </h3>
              {item.categorySubtitle && (
                <span className="font-script text-[#D4AF37] text-xs">
                  {item.categorySubtitle}
                </span>
              )}
            </div>
            <p className="font-outfit text-[#5C7070] text-sm mt-1 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Right: Price + Eye Icon */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <span
              className="font-outfit text-[#1A3A3A] font-semibold text-base"
              data-testid={`price-${item.id}`}
            >
              {item.price}/-
            </span>
            <button
              data-testid={`expand-eye-icon-${item.id}`}
              onClick={onToggle}
              className={`eye-btn p-2 rounded-full ${isExpanded ? "active" : ""}`}
              aria-label={isExpanded ? "Hide details" : "Show ingredients & nutrition"}
            >
              {isExpanded ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Section */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            data-testid={`expanded-section-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="expand-section rounded-b-xl p-4 md:p-5 -mt-2 pt-5">
              {/* Ingredients */}
              <div className="mb-4">
                <h4 className="font-playfair text-[#1A3A3A] text-sm font-semibold mb-2 uppercase tracking-wider">
                  Ingredients
                </h4>
                <div className="flex flex-wrap gap-2">
                  {item.ingredients.map((ing, i) => (
                    <span key={i} className="ingredient-pill font-outfit text-[#1A3A3A]">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Calories */}
              <div className="mb-4 flex items-center gap-3">
                <Flame className="w-4 h-4 text-[#D4AF37]" />
                <span className="font-outfit text-sm text-[#5C7070]">Approx. Calories:</span>
                <span className="calorie-badge text-sm" data-testid={`calories-${item.id}`}>
                  {item.calories} kcal
                </span>
              </div>

              {/* Health Advantages */}
              <div className="flex items-start gap-3">
                <Leaf className="w-4 h-4 text-green-700 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-playfair text-[#1A3A3A] text-sm font-semibold mb-1">
                    Health Advantages
                  </h4>
                  <p
                    className="font-outfit text-sm text-[#5C7070] leading-relaxed"
                    data-testid={`health-advantages-${item.id}`}
                  >
                    {item.healthAdvantages}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MenuItem;
