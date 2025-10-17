import { useRef, useState, useEffect, useCallback } from "react";

export interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  height: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  onEndReached?: () => void;
  buffer?: number;
}

export function VirtualList<T>({
  items,
  itemHeight,
  height,
  renderItem,
  onEndReached,
  buffer = 5,
}: VirtualListProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollTop, setScrollTop] = useState(0);

  const totalHeight = items.length * itemHeight;
  const visibleCount = Math.ceil(height / itemHeight);

  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - buffer);
  const endIndex = Math.min(items.length, startIndex + visibleCount + buffer * 2);

  const visibleItems = items.slice(startIndex, endIndex);

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const { scrollTop, clientHeight, scrollHeight } = containerRef.current;
    setScrollTop(scrollTop);

    if (onEndReached && scrollTop + clientHeight + 200 >= scrollHeight) {
      onEndReached();
    }
  }, [onEndReached]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    node.addEventListener("scroll", handleScroll);
    return () => node.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div
      ref={containerRef}
      style={{
        height,
        overflowY: "auto",
        position: "relative",
        border: "1px solid #ddd",
      }}
    >
      <div
        style={{
          height: totalHeight,
          position: "relative",
        }}
      >
        {visibleItems.map((item, i) => {
          const index = startIndex + i;
          const top = index * itemHeight;
          return (
            <div
              key={index}
              style={{
                position: "absolute",
                top,
                height: itemHeight,
                left: 0,
                right: 0,
              }}
            >
              {renderItem(item, index)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
