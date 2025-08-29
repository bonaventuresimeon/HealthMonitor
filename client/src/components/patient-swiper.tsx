import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PatientCard } from "@/components/patient-card";
import { type Patient } from "@shared/schema";

interface PatientSwiperProps {
  patients: Patient[];
}

export function PatientSwiper({ patients }: PatientSwiperProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 640px)": { slidesToScroll: 2 },
      "(min-width: 1024px)": { slidesToScroll: 3 },
      "(min-width: 1280px)": { slidesToScroll: 4 },
    },
  });

  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const onInit = useCallback((emblaApi: any) => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApi: any) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnDisabled(!emblaApi.canScrollPrev());
    setNextBtnDisabled(!emblaApi.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on("reInit", onInit);
    emblaApi.on("select", onSelect);
  }, [emblaApi, onInit, onSelect]);

  if (patients.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No patients to display</p>
      </div>
    );
  }

  return (
    <div className="patient-swiper">
      {/* Header with navigation */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold mb-1" data-testid="text-patients-title">
            Active Patients
          </h3>
          <p className="text-sm text-muted-foreground">
            Showing {patients.length} patients
          </p>
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={scrollPrev}
            disabled={prevBtnDisabled}
            className="h-9 w-9 rounded-full"
            data-testid="button-swiper-prev"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollNext}
            disabled={nextBtnDisabled}
            className="h-9 w-9 rounded-full"
            data-testid="button-swiper-next"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Swiper Container */}
      <div className="embla overflow-hidden" ref={emblaRef} data-testid="container-patient-swiper">
        <div className="embla__container flex gap-4">
          {patients.map((patient) => (
            <div
              key={patient.id}
              className="embla__slide flex-none w-full sm:w-1/2 lg:w-1/3 xl:w-1/4"
            >
              <PatientCard patient={patient} />
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center items-center gap-2 mt-6">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              index === selectedIndex
                ? "bg-primary scale-125"
                : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
            onClick={() => scrollTo(index)}
            data-testid={`button-pagination-dot-${index}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-muted rounded-full mt-4 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300 ease-out"
          style={{
            width: `${((selectedIndex + 1) / scrollSnaps.length) * 100}%`,
          }}
        />
      </div>

      {/* Mobile Touch Indicators */}
      <div className="flex justify-center items-center gap-1 mt-4 sm:hidden">
        <div className="flex items-center gap-1 px-3 py-1 bg-muted rounded-full text-xs text-muted-foreground">
          <span>← Swipe →</span>
        </div>
      </div>
    </div>
  );
}