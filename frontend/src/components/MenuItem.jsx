import { useState, useCallback } from "react";
import { Eye, EyeOff, Flame, Leaf, Share2, Link2, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const ShareIcon = ({ name, children }) => (
  <span className="flex items-center gap-2.5 w-full">
    {children}
    <span className="font-outfit text-sm">{name}</span>
  </span>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#25D366]">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#1A3A3A]">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#1877F2]">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const MenuItem = ({ item, isExpanded, onToggle, itemRef, isHighlighted }) => {
  const [copied, setCopied] = useState(false);

  const getShareUrl = useCallback(() => {
    const base = window.location.origin + window.location.pathname;
    return `${base}?item=${item.id}`;
  }, [item.id]);

  const getShareText = useCallback(() => {
    return `${item.name} (${item.price}/-) at Torino Social — ${item.description}`;
  }, [item.name, item.price, item.description]);

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const input = document.createElement("input");
      input.value = getShareUrl();
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [getShareUrl]);

  const handleWhatsApp = useCallback(() => {
    const text = `${getShareText()}\n\nCheck it out: ${getShareUrl()}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  }, [getShareText, getShareUrl]);

  const handleTwitter = useCallback(() => {
    const text = `${getShareText()}`;
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(getShareUrl())}`,
      "_blank"
    );
  }, [getShareText, getShareUrl]);

  const handleFacebook = useCallback(() => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getShareUrl())}`,
      "_blank"
    );
  }, [getShareUrl]);

  const handleNativeShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${item.name} — Torino Social`,
          text: getShareText(),
          url: getShareUrl(),
        });
      } catch {
        // User cancelled
      }
    }
  }, [item.name, getShareText, getShareUrl]);

  return (
    <div
      className={`animate-fade-slide-up ${isHighlighted ? "shared-highlight" : ""}`}
      data-testid={`menu-item-${item.id}`}
      ref={itemRef}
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
            {/* Dietary Tags */}
            {item.dietaryTags && item.dietaryTags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2" data-testid={`dietary-badges-${item.id}`}>
                {item.dietaryTags.includes("vegan") && (
                  <span className="dietary-tag-vegan">Vegan</span>
                )}
                {item.dietaryTags.includes("gluten-free") && (
                  <span className="dietary-tag-gf">GF</span>
                )}
                {item.dietaryTags.includes("nut-free") && (
                  <span className="dietary-tag-nf">NF</span>
                )}
              </div>
            )}
          </div>

          {/* Right: Price + Actions */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <span
              className="font-outfit text-[#1A3A3A] font-semibold text-base mr-1"
              data-testid={`price-${item.id}`}
            >
              {item.price}/-
            </span>

            {/* Share Button */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  data-testid={`share-btn-${item.id}`}
                  className="share-btn p-2 rounded-full text-[#5C7070] hover:text-[#D4AF37] hover:bg-[rgba(212,175,55,0.08)] transition-all duration-200"
                  aria-label="Share this item"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-48 bg-[#FDFBF7] border-[rgba(212,175,55,0.3)] shadow-lg rounded-xl p-1"
                data-testid={`share-menu-${item.id}`}
              >
                <DropdownMenuItem
                  onClick={handleCopyLink}
                  className="rounded-lg cursor-pointer focus:bg-[rgba(212,175,55,0.1)] px-3 py-2.5"
                  data-testid={`share-copy-link-${item.id}`}
                >
                  <ShareIcon name={copied ? "Copied!" : "Copy Link"}>
                    {copied ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Link2 className="w-4 h-4 text-[#D4AF37]" />
                    )}
                  </ShareIcon>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={handleWhatsApp}
                  className="rounded-lg cursor-pointer focus:bg-[rgba(212,175,55,0.1)] px-3 py-2.5"
                  data-testid={`share-whatsapp-${item.id}`}
                >
                  <ShareIcon name="WhatsApp">
                    <WhatsAppIcon />
                  </ShareIcon>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={handleTwitter}
                  className="rounded-lg cursor-pointer focus:bg-[rgba(212,175,55,0.1)] px-3 py-2.5"
                  data-testid={`share-twitter-${item.id}`}
                >
                  <ShareIcon name="X (Twitter)">
                    <XIcon />
                  </ShareIcon>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={handleFacebook}
                  className="rounded-lg cursor-pointer focus:bg-[rgba(212,175,55,0.1)] px-3 py-2.5"
                  data-testid={`share-facebook-${item.id}`}
                >
                  <ShareIcon name="Facebook">
                    <FacebookIcon />
                  </ShareIcon>
                </DropdownMenuItem>
                {typeof navigator !== "undefined" && navigator.share && (
                  <DropdownMenuItem
                    onClick={handleNativeShare}
                    className="rounded-lg cursor-pointer focus:bg-[rgba(212,175,55,0.1)] px-3 py-2.5"
                    data-testid={`share-native-${item.id}`}
                  >
                    <ShareIcon name="More...">
                      <Share2 className="w-4 h-4 text-[#1A3A3A]" />
                    </ShareIcon>
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Eye Icon */}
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
