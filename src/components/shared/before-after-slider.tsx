'use client'

import { useCallback, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface BeforeAfterSliderProps {
    beforeImage: string
    afterImage: string
    beforeLabel?: string
    afterLabel?: string
}

export function BeforeAfterSlider({
    beforeImage,
    afterImage,
    beforeLabel = 'Vorher',
    afterLabel = 'Nachher',
}: BeforeAfterSliderProps) {
    const [position, setPosition] = useState(50)
    const containerRef = useRef<HTMLDivElement>(null)
    const isDragging = useRef(false)

    const updatePosition = useCallback((clientX: number) => {
        const container = containerRef.current
        if (!container) return
        const rect = container.getBoundingClientRect()
        const x = clientX - rect.left
        const percent = Math.max(0, Math.min(100, (x / rect.width) * 100))
        setPosition(percent)
    }, [])

    const handlePointerDown = useCallback(
        (e: React.PointerEvent) => {
            isDragging.current = true
            ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
            updatePosition(e.clientX)
        },
        [updatePosition]
    )

    const handlePointerMove = useCallback(
        (e: React.PointerEvent) => {
            if (!isDragging.current) return
            updatePosition(e.clientX)
        },
        [updatePosition]
    )

    const handlePointerUp = useCallback(() => {
        isDragging.current = false
    }, [])

    return (
        <div
            ref={containerRef}
            className="relative aspect-video w-full select-none overflow-hidden"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            role="slider"
            aria-label="Vorher-Nachher-Vergleich"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 2))
                if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 2))
            }}
        >
            {/* After image (full width, background) */}
            <Image
                src={afterImage}
                alt={afterLabel}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
            />

            {/* Before image (clipped) */}
            <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
                <Image
                    src={beforeImage}
                    alt={beforeLabel}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                />
            </div>

            {/* Labels */}
            <span className="absolute left-3 top-3 rounded bg-black/60 px-2 py-1 text-xs font-medium text-white">
                {beforeLabel}
            </span>
            <span className="absolute right-3 top-3 rounded bg-black/60 px-2 py-1 text-xs font-medium text-white">
                {afterLabel}
            </span>

            {/* Handle */}
            <div
                className="absolute top-0 bottom-0 cursor-ew-resize"
                style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
            >
                <div className="absolute inset-0 w-0.5 bg-white mx-auto" />
                <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg">
                    <ChevronLeft className="h-4 w-4 text-foreground" />
                    <ChevronRight className="h-4 w-4 text-foreground" />
                </div>
            </div>
        </div>
    )
}
