"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent, motion } from "framer-motion";
import { Product } from "@/data/products";

interface Props {
    product: Product;
}

function useIsMobile() {
    const [mobile, setMobile] = useState(false);
    useEffect(() => {
        const check = () => setMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);
    return mobile;
}

export default function ProductBottleScroll({ product }: Props) {
    const isMobile = useIsMobile();
    const TOTAL_FRAMES = isMobile ? 60 : 120;

    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
    const [ready, setReady] = useState(false);
    const [loadProgress, setLoadProgress] = useState(0);
    const [hasFrames, setHasFrames] = useState(true);
    const currentFrameRef = useRef(0);
    const rafRef = useRef<number | null>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // ─── Frame Loading ─────────────────────────────────────────────────────────
    useEffect(() => {
        setReady(false);
        setHasFrames(true);
        setLoadProgress(0);

        const totalFrames = isMobile ? 60 : 120;
        const frameStep = isMobile ? 2 : 1; // skip every other frame on mobile
        imagesRef.current = new Array(totalFrames).fill(null);
        let loadedCount = 0;

        const onProgress = () => {
            loadedCount++;
            setLoadProgress(Math.round((loadedCount / totalFrames) * 100));
            if (loadedCount >= Math.min(8, totalFrames)) setReady(true);
        };

        const probeImg = new Image();
        probeImg.src = `${product.folderPath}/1.webp`;

        probeImg.onload = () => {
            imagesRef.current[0] = probeImg;
            onProgress();

            for (let i = 1; i < totalFrames; i++) {
                const img = new Image();
                img.decoding = "async";
                img.src = `${product.folderPath}/${i * frameStep + 1}.webp`;
                img.onload = () => {
                    imagesRef.current[i] = img;
                    onProgress();
                };
                img.onerror = onProgress;
            }
        };

        probeImg.onerror = () => {
            setHasFrames(false);
            setReady(true);
        };

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [product.folderPath, isMobile]);

    // ─── Canvas Draw ───────
    const drawImageToCanvas = useCallback(
        (ctx: CanvasRenderingContext2D, img: HTMLImageElement, canvas: HTMLCanvasElement) => {
            const isMobileCtx = window.innerWidth < 768;
            const dpr = isMobileCtx ? 1 : Math.min(window.devicePixelRatio || 1, 2);
            const w = canvas.clientWidth;
            const h = canvas.clientHeight;

            if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
                canvas.width = w * dpr;
                canvas.height = h * dpr;
                ctx.setTransform(1, 0, 0, 1, 0, 0); // reset before rescaling
                ctx.scale(dpr, dpr);
            }

            ctx.clearRect(0, 0, w, h);

            const imgAspect = img.naturalWidth / img.naturalHeight;
            const canvasAspect = w / h;
            let drawW: number, drawH: number, drawX: number, drawY: number;

            if (imgAspect > canvasAspect) {
                drawH = h;
                drawW = h * imgAspect;
                drawX = (w - drawW) / 2;
                drawY = 0;
            } else {
                drawW = w;
                drawH = w / imgAspect;
                drawX = 0;
                drawY = (h - drawH) / 2;
            }

            ctx.drawImage(img, drawX, drawY, drawW, drawH);
        },
        []
    );

    const drawFrame = useCallback(
        (frameIndex: number) => {
            const canvas = canvasRef.current;
            if (!canvas) return;

            // Use boolean to avoid recreating context unless strictly necessary
            const ctx = canvas.getContext("2d", { alpha: false, willReadFrequently: true });
            if (!ctx) return;

            const images = imagesRef.current;

            if (images[frameIndex] && images[frameIndex].complete) {
                drawImageToCanvas(ctx, images[frameIndex] as HTMLImageElement, canvas);
            } else {
                // Find closest previous frame
                for (let i = frameIndex - 1; i >= 0; i--) {
                    const img = images[i];
                    if (img && img.complete) {
                        drawImageToCanvas(ctx, img, canvas);
                        break;
                    }
                }
                // Also try closest next frame if no previous
                for (let i = frameIndex + 1; i < images.length; i++) {
                    const img = images[i];
                    if (img && img.complete) {
                        drawImageToCanvas(ctx, img, canvas);
                        break;
                    }
                }
            }
        },
        [drawImageToCanvas]
    );

    // Draw first frame on ready
    useEffect(() => {
        if (ready && hasFrames) drawFrame(0);
    }, [ready, hasFrames, drawFrame]);

    // Resize redraw
    useEffect(() => {
        if (!hasFrames) return;
        const handleResize = () => drawFrame(currentFrameRef.current);
        const ro = new ResizeObserver(handleResize);
        if (canvasRef.current) ro.observe(canvasRef.current);
        return () => ro.disconnect();
    }, [drawFrame, hasFrames]);

    // ─── Scroll → Frame ───────────────────────────────────────────────────────
    const pendingFrameRef = useRef<number | null>(null);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!hasFrames) return;
        const totalFrames = isMobile ? 60 : 120;
        const frameIndex = Math.min(totalFrames - 1, Math.floor(latest * totalFrames));
        pendingFrameRef.current = frameIndex;

        if (rafRef.current === null) {
            rafRef.current = requestAnimationFrame(() => {
                if (pendingFrameRef.current !== null && pendingFrameRef.current !== currentFrameRef.current) {
                    currentFrameRef.current = pendingFrameRef.current;
                    drawFrame(pendingFrameRef.current);
                }
                rafRef.current = null;
            });
        }
    });

    return (
        <div ref={containerRef} className={isMobile ? "h-[350vh] relative" : "h-[500vh] relative"}>
            <div className="sticky top-0 h-screen w-full flex items-center justify-center relative overflow-hidden" style={{ willChange: "transform" }}>
                {hasFrames ? (
                    <>
                        {/* Loading bar */}
                        {!ready && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-black/20">
                                <div className="w-36 md:w-48 h-[2px] bg-white/10 rounded-full overflow-hidden mb-3">
                                    <motion.div
                                        className="h-full rounded-full"
                                        style={{ background: product.gradient }}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${loadProgress}%` }}
                                        transition={{ ease: "linear", duration: 0.1 }}
                                    />
                                </div>
                                <p className="text-white/30 text-[10px] tracking-widest uppercase">
                                    Loading {loadProgress}%
                                </p>
                            </div>
                        )}

                        <canvas
                            ref={canvasRef}
                            className="absolute inset-0 w-full h-full"
                            style={{
                                opacity: ready ? 1 : 0,
                                transition: "opacity 0.5s ease",
                                willChange: "contents",
                                imageRendering: "auto",
                            }}
                        />

                        {/* Radial vignette — disabled on mobile to save paint performance */}
                        {!isMobile && (
                            <div
                                className="absolute inset-0 pointer-events-none z-10"
                                style={{
                                    background:
                                        "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.5) 100%)",
                                }}
                            />
                        )}
                    </>
                ) : (
                    // Fallback
                    <div className="flex flex-col items-center justify-center gap-4">
                        <div
                            className="w-36 h-36 md:w-48 md:h-48 rounded-full opacity-20 blur-3xl absolute"
                            style={{ background: product.themeColor }}
                        />
                        <div
                            className="text-[80px] md:text-[120px] font-black opacity-10 leading-none"
                            style={{ color: product.themeColor }}
                        >
                            {product.name.charAt(0)}
                        </div>
                        <p className="text-white/30 text-sm tracking-wider">Scroll to explore</p>
                    </div>
                )}
            </div>
        </div>
    );
}
