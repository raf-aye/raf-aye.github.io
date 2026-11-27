import {
  Children,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface HorizontalCarouselProps {
  children: ReactNode;
  label: string;
  sectionLabel?: string;
  heading: string;
}

const ArrowLeft = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ArrowRight = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

function getItemsPerPage() {
  if (window.matchMedia("(max-width: 640px)").matches) return 1;
  if (window.matchMedia("(max-width: 1024px)").matches) return 2;
  return 3;
}

export default function HorizontalCarousel({
  children,
  label,
  sectionLabel,
  heading,
}: HorizontalCarouselProps) {
  const items = Children.toArray(children);
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage);
  const [page, setPage] = useState(0);
  const [cardHeight, setCardHeight] = useState(0);
  // direction drives the CSS slide animation
  const [direction, setDirection] = useState<"left" | "right">("right");
  // animKey remounts the track so the CSS animation restarts cleanly
  const [animKey, setAnimKey] = useState(0);
  const measureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateItemsPerPage = () => {
      const next = getItemsPerPage();
      setItemsPerPage((current) => (current === next ? current : next));
    };
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  useEffect(() => {
    setPage(0);
  }, [itemsPerPage]);

  useEffect(() => {
    const element = measureRef.current;
    if (!element) return;
    const measureCards = () => {
      const heights = Array.from(element.children, (child) =>
        child.getBoundingClientRect().height
      );
      const tallest = Math.max(0, ...heights);
      setCardHeight((current) =>
        Math.abs(current - tallest) < 1 ? current : tallest
      );
    };
    const observer = new ResizeObserver(measureCards);
    observer.observe(element);
    measureCards();
    return () => observer.disconnect();
  }, [itemsPerPage]);

  const pageCount = Math.ceil(items.length / itemsPerPage);
  const visibleItems = items.slice(
    page * itemsPerPage,
    (page + 1) * itemsPerPage
  );

  const goNext = () => {
    setDirection("right");
    setAnimKey((k) => k + 1);
    setPage((p) => p + 1);
  };

  const goPrev = () => {
    setDirection("left");
    setAnimKey((k) => k + 1);
    setPage((p) => p - 1);
  };

  return (
    <div className="carousel-outer">
      <div className="carousel-header">
        <div>
          {sectionLabel && (
            <span className="section-label">{sectionLabel}</span>
          )}
          <h2 className="section-heading" style={{ marginBottom: 0 }}>
            {heading}
          </h2>
        </div>
      </div>

      <div className="carousel-stage">
        <button
          className="carousel-btn carousel-arrow carousel-arrow-prev"
          onClick={goPrev}
          disabled={page === 0}
          aria-label="Previous skills"
        >
          <ArrowLeft />
        </button>

        <div
          key={animKey}
          className="carousel-track"
          data-dir={direction}
          role="region"
          aria-label={label}
          style={{
            gridAutoRows: cardHeight > 0 ? `${cardHeight}px` : undefined,
          }}
        >
          {visibleItems}
        </div>

        <button
          className="carousel-btn carousel-arrow carousel-arrow-next"
          onClick={goNext}
          disabled={page >= pageCount - 1}
          aria-label="Next skills"
        >
          <ArrowRight />
        </button>

        <div
          ref={measureRef}
          className="carousel-measure"
          aria-hidden="true"
        >
          {items}
        </div>
      </div>
    </div>
  );
}
