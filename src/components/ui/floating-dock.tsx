import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";

interface DockItemType {
  id: string;
  title: string;
  icon: React.ReactNode;
  href?: string;
  onClick?: () => void;
}

interface FloatingDockProps {
  items: DockItemType[];
  position?: 'left' | 'right';
  className?: string;
}

const POSITION_CLASSES = {
  left: 'left-6 top-1/2 -translate-y-1/2',
  right: 'right-6 top-1/2 -translate-y-1/2',
};

export function FloatingDock({
  items,
  position = 'right',
  className,
}: FloatingDockProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isVertical = position === 'left' || position === 'right';

  return (
    <div className={cn("fixed z-50", POSITION_CLASSES[position], className)}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className={cn(
          "flex gap-1 px-2 py-2 rounded-2xl",
          isVertical ? "flex-col" : "flex-row"
        )}
        style={{
          background: "var(--color-glass)",
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
          border: "1px solid var(--color-glass-border)",
          boxShadow: "var(--color-shadow)",
        }}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <AnimatePresence mode="wait">
          {isExpanded ? (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className={cn("flex gap-1", isVertical ? "flex-col" : "flex-row")}
            >
              {items.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: isVertical ? 0 : 10, y: isVertical ? 10 : 0 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (item.href) {
                      window.open(item.href, "_blank");
                    } else if (item.onClick) {
                      item.onClick();
                    }
                  }}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-xl",
                    "transition-colors duration-200",
                    "hover:bg-white/10",
                    isVertical ? "flex-row min-w-[100px]" : "flex-col min-w-[60px]"
                  )}
                >
                  <div className="w-5 h-5 flex items-center justify-center text-white/70 hover:text-white">
                    {item.icon}
                  </div>
                  <span className="text-xs text-white/50 whitespace-nowrap">{item.title}</span>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="collapsed"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className={cn("flex gap-1", isVertical ? "flex-col" : "flex-row")}
            >
              {items.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (item.href) {
                      window.open(item.href, "_blank");
                    } else if (item.onClick) {
                      item.onClick();
                    }
                  }}
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    "transition-colors duration-200",
                    "text-white/60 hover:text-white hover:bg-white/10"
                  )}
                >
                  {item.icon}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
