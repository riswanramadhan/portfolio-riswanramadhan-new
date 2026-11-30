"use client";

import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  AppWindowMac,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Globe,
  LayoutGrid,
  Monitor,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
} from "motion/react";

import type { PortfolioProject } from "@/lib/portfolio-data";
import {
  projectGalleries,
  type GalleryDevice,
  type GallerySlide,
} from "@/lib/project-galleries";
import { cn } from "@/lib/utils";

interface StageSlide extends GallerySlide {
  /** The cover collage still goes through next/image; page captures are pre-sized. */
  optimized?: boolean;
}

// A captured mobile page is 390x844; the iPhone screen adds a status bar above it.
const PHONE_CAPTURE_RATIO = 844 / 390;
const PHONE_STATUS_BAR_RATIO = 0.13;
const PHONE_SCREEN_RATIO = PHONE_CAPTURE_RATIO + PHONE_STATUS_BAR_RATIO;
const DESKTOP_GAP = 24;
const SLIDE_SPRING = { type: "spring", stiffness: 240, damping: 30, mass: 0.9 } as const;
const EASE_APPLE = [0.22, 1, 0.36, 1] as const;

const DEVICE_OPTIONS: { value: GalleryDevice; label: string; Icon: LucideIcon }[] = [
  { value: "desktop", label: "Desktop", Icon: Monitor },
  { value: "mobile", label: "Mobile", Icon: Smartphone },
];

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(Math.max(value, minimum), maximum);
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function ProjectGallery({ project }: { project: PortfolioProject }) {
  const reduceMotion = Boolean(useReducedMotion());
  const gallery = projectGalleries[project.slug];

  const slidesByDevice = useMemo<Record<GalleryDevice, StageSlide[]>>(() => {
    const overview: StageSlide = {
      id: "overview",
      label: "Overview",
      src: project.previewImage,
      thumb: gallery?.overviewThumb ?? project.previewImage,
      optimized: true,
    };
    return {
      desktop: [overview, ...(gallery?.desktop ?? [])],
      mobile: gallery?.mobile ?? [],
    };
  }, [gallery, project.previewImage]);

  const [device, setDevice] = useState<GalleryDevice>("desktop");
  const [indexes, setIndexes] = useState<Record<GalleryDevice, number>>({
    desktop: 0,
    mobile: 0,
  });
  const [hasInteracted, setHasInteracted] = useState(false);
  const [stageWidth, setStageWidth] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const slides = slidesByDevice[device];
  const index = clamp(indexes[device], 0, slides.length - 1);
  const activeSlide = slides[index];
  const hasMobile = slidesByDevice.mobile.length > 0;
  const hasMultiple = slides.length > 1;
  const isPhoneMode = device === "mobile";
  const isCompactStage = stageWidth > 0 && stageWidth < 560;
  const stageHeight =
    stageWidth > 0
      ? stageWidth * (isPhoneMode && isCompactStage ? 1.2 : 0.625)
      : 0;

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      setStageWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const goTo = (nextIndex: number) => {
    setHasInteracted(true);
    setIndexes((previous) => ({
      ...previous,
      [device]: clamp(nextIndex, 0, slides.length - 1),
    }));
  };

  const switchDevice = (nextDevice: GalleryDevice) => {
    if (nextDevice === device) return;
    // Keep the visitor on the same page when both devices captured it.
    const matchingIndex = slidesByDevice[nextDevice].findIndex(
      (slide) => slide.id === activeSlide.id,
    );
    if (matchingIndex >= 0) {
      setIndexes((previous) => ({ ...previous, [nextDevice]: matchingIndex }));
    }
    setHasInteracted(true);
    setDevice(nextDevice);
  };

  // Keep the active thumbnail centred without scrolling the page itself.
  useEffect(() => {
    const strip = stripRef.current;
    const activeThumb = strip?.querySelector<HTMLElement>("[data-active='true']");
    if (!strip || !activeThumb) return;
    strip.scrollTo({
      left: activeThumb.offsetLeft - (strip.clientWidth - activeThumb.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [device, index, reduceMotion]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!hasMultiple) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    }
  };

  const caption =
    activeSlide.id === "overview"
      ? (gallery?.overviewCaption ?? "All pages at a glance")
      : (activeSlide.address ?? activeSlide.label);
  // Website captures show their address; anything else (a native app) shows its label.
  const CaptionIcon =
    activeSlide.id === "overview" ? LayoutGrid : activeSlide.address ? Globe : AppWindowMac;

  return (
    <motion.figure
      initial={reduceMotion ? false : { opacity: 0, x: 36, scale: 0.98 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduceMotion ? 0 : 0.8, ease: EASE_APPLE }}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${project.title} preview gallery`}
      tabIndex={hasMultiple ? 0 : undefined}
      onKeyDown={handleKeyDown}
      className="mx-auto w-[calc(100%-40px)] max-w-[1100px] rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/70 focus-visible:ring-offset-8 focus-visible:ring-offset-[#f1f1ef] sm:w-[calc(100%-64px)]"
    >
      {hasMultiple || hasMobile ? (
        <div className="mb-4 flex items-end justify-between gap-4 px-1 sm:mb-5">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-black/36">
              Preview{" "}
              <span className="ml-1.5 tabular-nums text-black/55">
                {pad(index + 1)} / {pad(slides.length)}
              </span>
            </p>
            <div className="mt-1.5 h-[1.75rem] overflow-hidden sm:h-[2rem]" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={`${device}-${activeSlide.id}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE_APPLE }}
                  className="truncate text-[19px] font-semibold leading-[1.4] tracking-[-0.04em] text-[#1c1c1e] sm:text-[23px]"
                >
                  {activeSlide.label}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {hasMobile ? (
            <DeviceSwitch
              device={device}
              counts={{
                desktop: slidesByDevice.desktop.length,
                mobile: slidesByDevice.mobile.length,
              }}
              layoutId={`device-switch-${project.slug}`}
              onChange={switchDevice}
            />
          ) : null}
        </div>
      ) : null}

      <div className="rounded-[18px] border border-black/8 bg-white/64 p-2.5 shadow-[0_30px_90px_rgba(0,0,0,.1)] backdrop-blur-xl sm:p-4">
        <div
          ref={stageRef}
          // Height is explicit once measured so the phone view can grow taller on small screens.
          style={stageHeight ? { height: stageHeight } : { aspectRatio: "16 / 10" }}
          className="group/stage relative w-full overflow-hidden rounded-[11px] bg-[#dddddb] transition-[height] duration-500 ease-[var(--ease-apple)] motion-reduce:transition-none"
        >
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ opacity: isPhoneMode ? 1 : 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.5 }}
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(85% 70% at 50% 108%, color-mix(in srgb, ${gallery?.accent ?? "#8a8a8a"} 46%, transparent), transparent 72%), radial-gradient(60% 50% at 50% -10%, rgba(255,255,255,.9), transparent 70%), #ecece9`,
            }}
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={device}
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.955, y: isPhoneMode ? 26 : -12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.975, y: isPhoneMode ? 14 : -8 }
              }
              transition={{ duration: reduceMotion ? 0.12 : 0.42, ease: EASE_APPLE }}
              className="absolute inset-0"
            >
              <GalleryTrack
                device={device}
                slides={slides}
                index={index}
                width={stageWidth}
                height={stageHeight}
                projectTitle={project.title}
                coverAlt={project.imageAlt}
                reduceMotion={reduceMotion}
                onIndexChange={goTo}
              />
            </motion.div>
          </AnimatePresence>

          {hasMultiple ? (
            <>
              <div
                className={cn(
                  "pointer-events-none absolute bottom-3 z-10 flex max-w-[calc(100%-24px)] sm:bottom-4",
                  isPhoneMode
                    ? "left-1/2 -translate-x-1/2"
                    : "left-3 sm:left-4",
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`${device}-${activeSlide.id}`}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.28, ease: EASE_APPLE }}
                    className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-white/14 bg-[#161617]/78 px-3 py-1.5 text-[10px] font-medium text-white shadow-[0_10px_26px_rgba(0,0,0,.22)] backdrop-blur-xl sm:text-[11px]"
                  >
                    <CaptionIcon className="size-3 shrink-0 opacity-70" strokeWidth={1.8} aria-hidden="true" />
                    <span className="truncate">{caption}</span>
                  </motion.span>
                </AnimatePresence>
              </div>

              <StageArrow
                direction="previous"
                disabled={index === 0}
                onClick={() => goTo(index - 1)}
              />
              <StageArrow
                direction="next"
                disabled={index === slides.length - 1}
                onClick={() => goTo(index + 1)}
              />
            </>
          ) : null}
        </div>

        {hasMultiple ? (
          <div className="mt-2.5 flex items-start gap-3 sm:mt-4">
            <div
              ref={stripRef}
              className={cn(
                "gallery-strip relative flex min-w-0 flex-1 overflow-x-auto px-1 pb-1 pt-1",
                isPhoneMode ? "gap-1 sm:gap-1.5" : "gap-2.5 sm:gap-3",
              )}
            >
              {slides.map((slide, slideIndex) => {
                const isActive = slideIndex === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    data-active={isActive}
                    aria-label={`Show ${slide.label}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => goTo(slideIndex)}
                    className={cn(
                      "group/thumb shrink-0 rounded-[11px] focus-visible:outline-none",
                      isPhoneMode ? "w-[58px] text-center sm:w-[76px]" : "text-left",
                    )}
                  >
                    <span
                      className={cn(
                        "relative block overflow-hidden bg-[#e4e4e2] transition-[opacity,box-shadow,transform] duration-500 ease-[var(--ease-apple)] group-focus-visible/thumb:ring-2 group-focus-visible/thumb:ring-black",
                        isPhoneMode
                          ? "mx-auto h-[78px] w-[36px] rounded-[8px] sm:h-[104px] sm:w-[48px] sm:rounded-[10px]"
                          : "h-[48px] w-[77px] rounded-[8px] sm:h-[66px] sm:w-[106px] sm:rounded-[10px]",
                        isActive
                          ? "shadow-[0_0_0_2px_#fff,0_0_0_4px_#171717,0_10px_22px_rgba(0,0,0,.16)]"
                          : "opacity-55 shadow-[0_0_0_1px_rgba(17,17,17,.1)] group-hover/thumb:-translate-y-0.5 group-hover/thumb:opacity-100",
                      )}
                    >
                      <Image
                        src={slide.thumb}
                        alt=""
                        fill
                        unoptimized
                        sizes="128px"
                        draggable={false}
                        className={cn(
                          "object-cover",
                          slide.id === "overview" ? "object-center" : "object-top",
                        )}
                      />
                    </span>
                    <span
                      className={cn(
                        "mt-2 block truncate text-[10px] font-medium leading-[1.2] tracking-[-0.01em] transition-colors duration-500",
                        isPhoneMode ? "w-full" : "w-[77px] sm:w-[106px]",
                        isActive ? "text-[#171717]" : "text-black/40",
                      )}
                    >
                      {slide.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <span
              aria-hidden="true"
              className={cn(
                "mt-1 hidden shrink-0 items-center gap-1.5 rounded-full border border-black/7 bg-[#f2f2f4] py-1.5 pl-3 pr-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-black/50 transition-opacity duration-700 sm:inline-flex",
                hasInteracted ? "opacity-0" : "opacity-100",
              )}
            >
              Swipe or drag
              <ChevronsRight className="mobile-swipe-cue size-3.5" strokeWidth={1.8} />
            </span>
          </div>
        ) : null}
      </div>
    </motion.figure>
  );
}

interface DeviceSwitchProps {
  device: GalleryDevice;
  counts: Record<GalleryDevice, number>;
  layoutId: string;
  onChange: (device: GalleryDevice) => void;
}

function DeviceSwitch({ device, counts, layoutId, onChange }: DeviceSwitchProps) {
  return (
    <div
      role="tablist"
      aria-label="Preview device"
      className="relative inline-flex shrink-0 items-center rounded-full border border-black/6 bg-[#ececee] p-1 shadow-[inset_0_1px_3px_rgba(0,0,0,.07)]"
    >
      {DEVICE_OPTIONS.map(({ value, label, Icon }) => {
        const isActive = device === value;
        return (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`${label} preview, ${counts[value]} screens`}
            onClick={() => onChange(value)}
            className={cn(
              "group/device relative flex h-9 items-center gap-2 rounded-full px-3 text-[12px] font-medium transition-colors duration-500 ease-[var(--ease-apple)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 sm:h-10 sm:px-4",
              isActive ? "text-white" : "text-black/50 hover:text-black",
            )}
          >
            {isActive ? (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-[#171717] shadow-[inset_0_0_0_1px_rgba(255,255,255,.12),0_8px_20px_rgba(0,0,0,.24)]"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
              />
            ) : null}
            <motion.span
              className="relative z-10 flex"
              animate={{ scale: isActive ? 1 : 0.9, rotate: isActive ? 0 : -6 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
            >
              <Icon className="size-4" strokeWidth={1.7} aria-hidden="true" />
            </motion.span>
            <span className="relative z-10 hidden min-[420px]:inline">{label}</span>
            <sup
              className={cn(
                "relative z-10 text-[8px] tabular-nums",
                isActive ? "text-white/60" : "text-black/40",
              )}
            >
              [{counts[value]}]
            </sup>
          </button>
        );
      })}
    </div>
  );
}

interface StageArrowProps {
  direction: "previous" | "next";
  disabled: boolean;
  onClick: () => void;
}

function StageArrow({ direction, disabled, onClick }: StageArrowProps) {
  const Icon = direction === "previous" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "previous" ? "Previous screen" : "Next screen"}
      className={cn(
        "absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/88 text-[#171717] shadow-[0_12px_30px_rgba(0,0,0,.16)] backdrop-blur-xl transition-[opacity,transform,background-color] duration-500 ease-[var(--ease-apple)] hover:scale-105 hover:bg-white focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black disabled:pointer-events-none disabled:opacity-0 sm:flex lg:opacity-0 lg:group-hover/stage:opacity-100",
        direction === "previous" ? "left-3 lg:left-4" : "right-3 lg:right-4",
      )}
    >
      <Icon className="size-4" strokeWidth={1.9} aria-hidden="true" />
    </button>
  );
}

interface GalleryTrackProps {
  device: GalleryDevice;
  slides: StageSlide[];
  index: number;
  width: number;
  height: number;
  projectTitle: string;
  coverAlt: string;
  reduceMotion: boolean;
  onIndexChange: (index: number) => void;
}

function GalleryTrack({
  device,
  slides,
  index,
  width,
  height,
  projectTitle,
  coverAlt,
  reduceMotion,
  onIndexChange,
}: GalleryTrackProps) {
  const isPhone = device === "mobile";
  const bezel = isPhone ? Math.max(4, height * 0.0105) : 0;
  const itemHeight = isPhone ? height * 0.86 : height;
  const screenWidth = isPhone ? (itemHeight - bezel * 2) / PHONE_SCREEN_RATIO : 0;
  const itemWidth = isPhone ? screenWidth + bezel * 2 : width;
  const gap = isPhone ? itemWidth * 0.2 : DESKTOP_GAP;
  const step = itemWidth + gap;
  const base = isPhone ? (width - itemWidth) / 2 : 0;
  const target = base - index * step;
  const geometry = `${width}x${height}`;

  const x = useMotionValue(target);
  const lastGeometry = useRef(geometry);
  const isDragging = useRef(false);

  useEffect(() => {
    const geometryChanged = lastGeometry.current !== geometry;
    lastGeometry.current = geometry;
    if (reduceMotion || geometryChanged) {
      x.stop();
      x.set(target);
      return;
    }
    const controls = animate(x, target, SLIDE_SPRING);
    return () => controls.stop();
  }, [geometry, reduceMotion, target, x]);

  const handleDragEnd = (_event: unknown, info: PanInfo) => {
    const projected = info.offset.x + info.velocity.x * 0.18;
    const threshold = Math.min(step * 0.2, 110);
    let delta = 0;
    if (Math.abs(projected) > threshold) {
      const steps = isPhone ? Math.max(1, Math.round(Math.abs(projected) / step)) : 1;
      delta = -Math.sign(projected) * steps;
    }
    const nextIndex = clamp(index + delta, 0, slides.length - 1);
    if (nextIndex === index) {
      if (reduceMotion) x.set(target);
      else animate(x, target, SLIDE_SPRING);
    } else {
      onIndexChange(nextIndex);
    }
    // Let the click that ends a drag pass before taps are accepted again.
    window.setTimeout(() => {
      isDragging.current = false;
    }, 0);
  };

  const canDrag = slides.length > 1 && width > 0;

  return (
    <motion.div
      style={{ x, gap }}
      drag={canDrag ? "x" : false}
      dragConstraints={{ left: base - (slides.length - 1) * step, right: base }}
      dragElastic={0.14}
      dragMomentum={false}
      onDragStart={() => {
        isDragging.current = true;
      }}
      onDragEnd={handleDragEnd}
      className={cn(
        "absolute inset-y-0 left-0 flex w-full items-center",
        canDrag && "cursor-grab touch-pan-y active:cursor-grabbing",
      )}
    >
      {slides.map((slide, slideIndex) => {
        const isActive = slideIndex === index;
        const isNear = Math.abs(slideIndex - index) <= 1;
        const alt =
          slide.id === "overview"
            ? coverAlt
            : `${projectTitle}: ${slide.label} screen on ${device}`;

        if (!isPhone) {
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className="relative h-full w-full shrink-0 overflow-hidden"
            >
              <SlideImage
                slide={slide}
                alt={alt}
                eager={isNear}
                priority={slideIndex === 0}
                sizes="(max-width: 768px) 100vw, 1100px"
              />
            </div>
          );
        }

        return (
          <motion.div
            key={slide.id}
            aria-hidden={!isActive}
            initial={false}
            animate={{
              scale: isActive ? 1 : 0.86,
              opacity: isActive ? 1 : 0.46,
            }}
            transition={reduceMotion ? { duration: 0 } : SLIDE_SPRING}
            onClick={() => {
              if (!isDragging.current && !isActive) onIndexChange(slideIndex);
            }}
            className={cn("relative shrink-0", !isActive && "cursor-pointer")}
          >
            <PhoneFrame
              width={itemWidth}
              height={itemHeight}
              bezel={bezel}
              screenWidth={screenWidth}
              statusBar={slide.statusBar}
            >
              <SlideImage slide={slide} alt={alt} eager={isNear} sizes="320px" />
            </PhoneFrame>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

function isDarkColor(hex: string) {
  const value = hex.replace("#", "");
  if (value.length !== 6) return false;
  const [red, green, blue] = [0, 2, 4].map((start) => parseInt(value.slice(start, start + 2), 16));
  return (red * 299 + green * 587 + blue * 114) / 1000 < 140;
}

interface PhoneFrameProps {
  width: number;
  height: number;
  bezel: number;
  screenWidth: number;
  statusBar?: string;
  children: ReactNode;
}

/** iPhone-style frame: titanium edge, side buttons, and a status bar with the Dynamic Island. */
function PhoneFrame({
  width,
  height,
  bezel,
  screenWidth,
  statusBar = "#ffffff",
  children,
}: PhoneFrameProps) {
  const radius = width * 0.165;
  const barHeight = screenWidth * PHONE_STATUS_BAR_RATIO;
  const ink = isDarkColor(statusBar) ? "#ffffff" : "#0b0b0c";
  const showStatusDetails = screenWidth >= 170;
  const iconHeight = screenWidth * 0.036;
  const buttonWidth = Math.max(1.5, bezel * 0.38);

  return (
    <div
      style={{ width, height, padding: bezel, borderRadius: radius }}
      className="relative bg-[linear-gradient(145deg,#5b5b5f_0%,#232325_34%,#0b0b0c_100%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,.2),0_30px_60px_rgba(0,0,0,.28),0_8px_18px_rgba(0,0,0,.18)]"
    >
      {[
        { side: "left", top: "17%", size: "4.2%" },
        { side: "left", top: "25.5%", size: "7.6%" },
        { side: "left", top: "35%", size: "7.6%" },
        { side: "right", top: "29%", size: "11.5%" },
      ].map((button) => (
        <span
          key={`${button.side}-${button.top}`}
          aria-hidden="true"
          className="absolute rounded-full bg-[#2b2b2e]"
          style={{
            [button.side]: -buttonWidth * 0.75,
            top: button.top,
            width: buttonWidth,
            height: button.size,
          }}
        />
      ))}

      <div
        className="relative flex h-full w-full flex-col overflow-hidden bg-black shadow-[0_0_0_1px_rgba(0,0,0,.9)]"
        style={{ borderRadius: Math.max(radius - bezel, 0) }}
      >
        <div
          aria-hidden="true"
          className="relative shrink-0"
          style={{ height: barHeight, backgroundColor: statusBar, color: ink }}
        >
          {showStatusDetails ? (
            <span
              className="absolute left-[10%] top-[54%] -translate-y-1/2 font-semibold leading-none tracking-[-0.02em] tabular-nums"
              style={{ fontSize: screenWidth * 0.046 }}
            >
              9:41
            </span>
          ) : null}

          {/* Dynamic Island */}
          <span
            className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"
            style={{ top: barHeight * 0.2, width: screenWidth * 0.31, height: barHeight * 0.64 }}
          >
            <span className="absolute right-[13%] top-1/2 aspect-square h-[34%] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#3d4a66,#0d1220_70%)]" />
          </span>

          {showStatusDetails ? (
            <span
              className="absolute right-[8.5%] top-[54%] flex -translate-y-1/2 items-center"
              style={{ gap: screenWidth * 0.014 }}
            >
              <svg viewBox="0 0 18 12" style={{ height: iconHeight }} fill="currentColor">
                <rect x="0" y="8" width="3" height="4" rx="0.8" />
                <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
                <rect x="10" y="3" width="3" height="9" rx="0.8" />
                <rect x="15" y="0" width="3" height="12" rx="0.8" />
              </svg>
              <svg viewBox="0 0 17 12" style={{ height: iconHeight }} fill="currentColor">
                <path d="M8.5 2.3c2.5 0 4.7 1 6.3 2.6l1.1-1.2C14 1.8 11.4.6 8.5.6S3 1.8 1.1 3.7l1.1 1.2C3.8 3.3 6 2.3 8.5 2.3Z" />
                <path d="M8.5 6c1.5 0 2.8.6 3.8 1.5l1.1-1.2C12.1 5.1 10.4 4.3 8.5 4.3s-3.6.8-4.9 2l1.1 1.2C5.7 6.6 7 6 8.5 6Z" />
                <path d="M8.5 8c-.9 0-1.7.4-2.300 1l2.300 2.500L10.800 9c-.6-.6-1.400-1-2.300-1Z" />
              </svg>
              <svg viewBox="0 0 27 12" style={{ height: iconHeight }} fill="none">
                <rect x="0.6" y="0.6" width="22.8" height="10.8" rx="3.2" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
                <rect x="2.3" y="2.3" width="19.4" height="7.4" rx="1.9" fill="currentColor" />
                <path d="M25 4v4c.9-.3 1.5-1.1 1.5-2S25.9 4.3 25 4Z" fill="currentColor" fillOpacity="0.5" />
              </svg>
            </span>
          ) : null}
        </div>

        <div className="relative min-h-0 flex-1 bg-white">{children}</div>
      </div>
    </div>
  );
}

interface SlideImageProps {
  slide: StageSlide;
  alt: string;
  eager: boolean;
  priority?: boolean;
  sizes: string;
}

function SlideImage({ slide, alt, eager, priority = false, sizes }: SlideImageProps) {
  return (
    <span
      className="absolute inset-0 block bg-cover bg-top"
      // The tiny thumbnail doubles as a blurred placeholder while the full capture loads.
      style={slide.optimized ? undefined : { backgroundImage: `url("${slide.thumb}")` }}
    >
      <Image
        src={slide.src}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? undefined : eager ? "eager" : "lazy"}
        unoptimized={!slide.optimized}
        sizes={sizes}
        draggable={false}
        className={cn(
          "select-none object-cover",
          slide.id === "overview" ? "object-center" : "object-top",
        )}
      />
    </span>
  );
}
