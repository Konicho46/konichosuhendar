import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Circle, Expand, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export type ImageSlide = { id: string; image: string; title: string };

export function ImageSlider({ slides, projectTitle }: { slides: ImageSlide[]; projectTitle: string }) {
  const [viewportRef, api] = useEmblaCarousel({ loop: slides.length > 1, align: "start" });
  const [active, setActive] = useState(0);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const syncActive = useCallback(() => { if (api) setActive(api.selectedScrollSnap()); }, [api]);

  useEffect(() => {
    if (!api) return;
    syncActive();
    api.on("select", syncActive).on("reInit", syncActive);
    return () => { api.off("select", syncActive).off("reInit", syncActive); };
  }, [api, syncActive]);

  if (!slides.length) return null;
  const viewerSlide = slides[viewerIndex];
  return (
    <section aria-label={`${projectTitle} image slider`} aria-roledescription="carousel" className="min-w-0 border-t border-dashed border-border py-8">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="eyebrow">Image Slider</h2>
        <div className="flex items-center gap-3">
          <span className="mono-label text-muted-foreground" aria-live="polite">{active + 1} / {slides.length}</span>
          {slides.length > 1 && <>
            <Button variant="outline" size="icon" aria-label="Previous slide" onClick={() => api?.scrollPrev()}><ChevronLeft /></Button>
            <Button variant="outline" size="icon" aria-label="Next slide" onClick={() => api?.scrollNext()}><ChevronRight /></Button>
          </>}
        </div>
      </div>
      <div ref={viewportRef} className="overflow-hidden" data-lenis-prevent tabIndex={0} aria-label="Slide images" onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          if (event.key === "ArrowLeft") api?.scrollPrev(); else api?.scrollNext();
        }
      }}>
        <div className="flex touch-pan-y pinch-zoom">
          {slides.map((slide, index) => <figure key={slide.id} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`} aria-hidden={index !== active} inert={index !== active} className="min-w-0 flex-[0_0_100%]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-secondary">
              <button
                type="button"
                aria-label={`Enlarge ${slide.title || `${projectTitle} design image ${index + 1}`}`}
                onClick={() => { setViewerIndex(index); setViewerOpen(true); }}
                className="group/image relative block h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
              >
                <img src={slide.image} alt={slide.title || `${projectTitle} design image ${index + 1}`} loading="lazy" className="h-full w-full object-contain" />
                <span className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/90 px-3 py-2 text-foreground shadow-sm backdrop-blur-sm transition-colors group-hover/image:bg-accent group-hover/image:text-accent-foreground">
                  <Expand className="size-4" aria-hidden="true" />
                  <span className="mono-label">Enlarge</span>
                </span>
              </button>
            </div>
            <figcaption className="display min-h-16 break-words py-5 text-lg leading-relaxed">{slide.title}</figcaption>
          </figure>)}
        </div>
      </div>
      {slides.length > 1 && <div className="flex flex-wrap justify-center gap-1" aria-label="Choose slide">{slides.map((slide, index) => <Button key={slide.id} variant="ghost" size="icon" aria-label={`Go to slide ${index + 1}`} aria-current={index === active ? "true" : undefined} onClick={() => api?.scrollTo(index)} className={cn("h-8 w-8", index === active ? "text-accent" : "text-muted-foreground")}><Circle className={cn("size-2", index === active && "fill-current")} /></Button>)}</div>}
      <Dialog open={viewerOpen} onOpenChange={setViewerOpen}>
        {viewerSlide && <DialogContent className="flex h-[min(90dvh,900px)] w-[calc(100vw-1rem)] max-w-6xl flex-col gap-3 overflow-hidden p-3 sm:w-[calc(100vw-2rem)] sm:gap-4 sm:p-5">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 pr-9 sm:gap-4 sm:pr-10">
            <DialogHeader className="min-w-0 space-y-1 text-left">
              <DialogTitle className="display truncate text-base sm:text-lg">{viewerSlide.title || `${projectTitle} design image ${viewerIndex + 1}`}</DialogTitle>
              <DialogDescription className="text-xs">Use the controls or pinch and drag to inspect details.</DialogDescription>
            </DialogHeader>
            <TransformWrapper key={`${viewerSlide.id}-${viewerIndex}`} initialScale={1} minScale={1} maxScale={4} centerOnInit wheel={{ step: 0.12 }} doubleClick={{ step: 0.5 }} panning={{ velocityDisabled: true }}>
              {({ zoomIn, zoomOut, resetTransform, state }) => <div className="flex items-center gap-1 sm:gap-2">
                <Button type="button" variant="outline" size="icon" aria-label="Zoom out" disabled={state.scale <= 1} onClick={() => zoomOut(0.5)} className="size-9 sm:size-10"><ZoomOut /></Button>
                <Button type="button" variant="outline" size="icon" aria-label="Reset zoom" onClick={() => resetTransform()} className="size-9 sm:size-10"><RotateCcw /></Button>
                <Button type="button" variant="outline" size="icon" aria-label="Zoom in" disabled={state.scale >= 4} onClick={() => zoomIn(0.5)} className="size-9 sm:size-10"><ZoomIn /></Button>
              </div>}
            </TransformWrapper>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden rounded-md bg-secondary/60">
            <TransformWrapper key={`image-${viewerSlide.id}-${viewerIndex}`} initialScale={1} minScale={1} maxScale={4} centerOnInit wheel={{ step: 0.12 }} doubleClick={{ step: 0.5 }} panning={{ velocityDisabled: true }}>
              <TransformComponent wrapperStyle={{ width: "100%", height: "100%" }} contentStyle={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={viewerSlide.image} alt={viewerSlide.title || `${projectTitle} design image ${viewerIndex + 1}`} className="max-h-full max-w-full select-none object-contain" draggable={false} />
              </TransformComponent>
            </TransformWrapper>
          </div>
        </DialogContent>}
      </Dialog>
    </section>
  );
}