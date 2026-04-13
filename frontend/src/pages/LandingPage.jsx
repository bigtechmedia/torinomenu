import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import CategoryTabs from "@/components/CategoryTabs";
import MenuSection from "@/components/MenuSection";
import DietaryFilters from "@/components/DietaryFilters";
import Footer from "@/components/Footer";
import { categories as staticCategories, menuItems as staticBeverages } from "@/data/menuData";
import { foodItems as staticFood } from "@/data/foodData";
import dietaryTagsMap from "@/data/dietaryTags";
import { Search, X, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

// Static fallback with tags merged
const staticItems = [...staticBeverages, ...staticFood].map((item) => ({
  ...item,
  dietaryTags: dietaryTagsMap[item.id] || [],
  visible: true,
}));

export default function LandingPage() {
  const [items, setItems] = useState(staticItems);
  const [categories, setCategories] = useState(staticCategories);
  const [settings, setSettings] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedItems, setExpandedItems] = useState(new Set());
  const [highlightedItem, setHighlightedItem] = useState(null);
  const [activeDietary, setActiveDietary] = useState(new Set());
  const itemRefs = useRef({});
  const deepLinkProcessed = useRef(false);

  // Fetch from API (falls back to static data)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [menuRes, catRes, settingsRes] = await Promise.all([
          axios.get(`${API}/menu`),
          axios.get(`${API}/categories`),
          axios.get(`${API}/settings`),
        ]);
        if (menuRes.data.length > 0) setItems(menuRes.data);
        if (catRes.data.length > 0) setCategories(catRes.data);
        if (settingsRes.data) setSettings(settingsRes.data);
      } catch {
        // Static data already loaded as fallback
      }
    };
    fetchData();
  }, []);

  // Deep-link
  useEffect(() => {
    if (deepLinkProcessed.current) return;
    const params = new URLSearchParams(window.location.search);
    const sharedItemId = params.get("item");
    if (!sharedItemId) return;
    const item = items.find((i) => i.id === sharedItemId);
    if (!item) return;
    deepLinkProcessed.current = true;
    setActiveCategory(item.category);
    setExpandedItems(new Set([sharedItemId]));
    setHighlightedItem(sharedItemId);
    const timer = setTimeout(() => {
      const el = itemRefs.current[sharedItemId];
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 600);
    return () => clearTimeout(timer);
  }, [items]);

  const filteredItems = useMemo(() => {
    let filtered = items;
    if (activeCategory !== "all") {
      filtered = filtered.filter((item) => item.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          (item.ingredients || []).some((ing) => ing.toLowerCase().includes(q))
      );
    }
    if (activeDietary.size > 0) {
      filtered = filtered.filter((item) =>
        [...activeDietary].every((tag) => (item.dietaryTags || []).includes(tag))
      );
    }
    return filtered;
  }, [items, activeCategory, searchQuery, activeDietary]);

  const toggleExpand = useCallback((itemId) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      next.has(itemId) ? next.delete(itemId) : next.add(itemId);
      return next;
    });
  }, []);

  const toggleDietary = useCallback((tag) => {
    if (tag === "clear") { setActiveDietary(new Set()); return; }
    setActiveDietary((prev) => {
      const next = new Set(prev);
      next.has(tag) ? next.delete(tag) : next.add(tag);
      return next;
    });
  }, []);

  const setItemRef = useCallback((id, el) => { itemRefs.current[id] = el; }, []);

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <Navbar settings={settings} />
      <HeroSection settings={settings} />

      <section id="menu" className="relative noise-bg py-16 md:py-24">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="font-script text-[#D4AF37] text-3xl md:text-4xl mb-2">Our Menu</p>
            <h2 className="font-playfair text-[#1A3A3A] text-3xl md:text-4xl font-bold tracking-tight" data-testid="menu-heading">
              Curated For Every Mood
            </h2>
            <div className="gold-line w-24 mx-auto mt-4" />
          </div>

          <div className="max-w-md mx-auto mb-8 relative" data-testid="menu-search-container">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#D4AF37]" />
            <input
              type="text" data-testid="menu-search-input"
              placeholder="Search menu items, ingredients..."
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input w-full pl-11 pr-10 py-3 font-outfit text-[#1A3A3A] text-base placeholder:text-[#5C7070]"
            />
            {searchQuery && (
              <button data-testid="search-clear-btn" onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C7070] hover:text-[#1A3A3A]">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <CategoryTabs categories={categories} activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

          <div className="mt-5">
            <DietaryFilters activeDietary={activeDietary} onToggle={toggleDietary} />
          </div>

          <p className="text-sm text-[#5C7070] font-outfit mt-6 mb-6" data-testid="results-count">
            {filteredItems.length} item{filteredItems.length !== 1 ? "s" : ""} found
          </p>

          <MenuSection items={filteredItems} expandedItems={expandedItems} onToggleExpand={toggleExpand}
            highlightedItem={highlightedItem} setItemRef={setItemRef} />
        </div>
      </section>

      <Footer settings={settings} />

      {/* Admin Link */}
      <Link to="/admin" data-testid="admin-link"
        className="fixed bottom-16 left-4 z-50 bg-[#1A3A3A] text-[#D4AF37] p-2.5 rounded-full shadow-lg hover:bg-[#1A3A3A]/90 transition-all"
        title="Admin Panel">
        <Settings className="w-4 h-4" />
      </Link>
    </div>
  );
}
