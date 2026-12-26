import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { FaGithub, FaArrowUpRightFromSquare, FaChevronLeft, FaChevronRight, FaXmark } from 'react-icons/fa6'

const Lightbox = ({ gallery, index, setIndex, onClose, title }) => {
    const touchStartX = useRef(null)
    const rootRef = useRef(null)
    const count = gallery.length

    const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count, setIndex])
    const next = useCallback(() => setIndex((i) => (i + 1) % count), [count, setIndex])

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose()
            else if (e.key === 'ArrowLeft') prev()
            else if (e.key === 'ArrowRight') next()
        }
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', onKey)
        return () => {
            document.body.style.overflow = prevOverflow
            window.removeEventListener('keydown', onKey)
        }
    }, [onClose, prev, next])

    useEffect(() => {
        const el = rootRef.current
        const request = el.requestFullscreen || el.webkitRequestFullscreen
        const onFsChange = () => {
            if (!(document.fullscreenElement || document.webkitFullscreenElement)) onClose()
        }
        document.addEventListener('fullscreenchange', onFsChange)
        document.addEventListener('webkitfullscreenchange', onFsChange)

        // iPhone Safari has no element fullscreen; the fixed overlay is the fallback there
        if (request && !(document.fullscreenElement || document.webkitFullscreenElement)) {
            Promise.resolve(request.call(el))
                .then(() => screen.orientation?.lock?.('landscape'))
                .catch(() => {})
        }

        return () => {
            document.removeEventListener('fullscreenchange', onFsChange)
            document.removeEventListener('webkitfullscreenchange', onFsChange)
            screen.orientation?.unlock?.()
            if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
            else if (document.webkitFullscreenElement) document.webkitExitFullscreen?.()
        }
    }, [onClose])

    const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
    const onTouchEnd = (e) => {
        if (touchStartX.current === null) return
        const dx = e.changedTouches[0].clientX - touchStartX.current
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
        touchStartX.current = null
    }

    return createPortal(
        <div ref={rootRef} className="fixed inset-0 z-[100] flex h-[100dvh] w-screen flex-col bg-black text-white" role="dialog" aria-modal="true" onClick={onClose}>
            <div className="flex items-center justify-between p-3 sm:p-4">
                <span className="text-sm text-stone-300">{index + 1} / {count}</span>
                <button type="button" aria-label="Close" onClick={onClose}
                    className="rounded-full p-2 text-2xl transition hover:bg-white/10">
                    <FaXmark />
                </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16"
                onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
                <img src={gallery[index]} alt={`${title} screenshot ${index + 1}`}
                    onClick={(e) => e.stopPropagation()}
                    className="max-h-full max-w-full select-none object-contain" draggable={false} />
                {count > 1 && (
                    <>
                        <button type="button" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); prev() }}
                            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-3 text-xl transition hover:bg-white/20 sm:left-4">
                            <FaChevronLeft />
                        </button>
                        <button type="button" aria-label="Next image" onClick={(e) => { e.stopPropagation(); next() }}
                            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-3 text-xl transition hover:bg-white/20 sm:right-4">
                            <FaChevronRight />
                        </button>
                    </>
                )}
            </div>

            {count > 1 && (
                <div className="overflow-x-auto p-3 sm:p-4" onClick={(e) => e.stopPropagation()}>
                    <div className="mx-auto flex w-max gap-2 sm:gap-3">
                        {gallery.map((src, i) => (
                            <button key={i} type="button" onClick={() => setIndex(i)}
                                className={`h-12 w-20 shrink-0 overflow-hidden rounded-md border-2 transition sm:h-16 sm:w-28 ${i === index ? 'border-yellow-400' : 'border-transparent opacity-50 hover:opacity-100'}`}>
                                <img className="h-full w-full object-cover object-top" src={src} alt={`${title} thumbnail ${i + 1}`} />
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>,
        document.body
    )
}

const Card = ({ image, images = [], title, category, subtitle, highlights = [], tags = [], demo, github }) => {
    const [active, setActive] = useState(image)
    const [lightboxIndex, setLightboxIndex] = useState(null)
    const gallery = images.length ? images : [image]
    const closeLightbox = useCallback(() => setLightboxIndex(null), [])

    const openLightbox = () => {
        const i = gallery.indexOf(active)
        setLightboxIndex(i === -1 ? 0 : i)
    }

    useEffect(() => {
        if (lightboxIndex !== null) setActive(gallery[lightboxIndex])
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [lightboxIndex])

    return (
        <div className="flex flex-col gap-8 rounded-2xl border border-stone-200 bg-white p-4 shadow-lg shadow-stone-200/50 lg:flex-row-reverse lg:items-center lg:p-8 dark:border-white/10 dark:bg-gradient-to-b dark:from-zinc-900 dark:to-zinc-950 dark:shadow-none">
            <div className="lg:w-3/5">
                <button type="button" onClick={openLightbox} aria-label={`View ${title} in full screen`}
                    className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-stone-200 bg-stone-100 dark:border-white/10 dark:bg-black">
                    <img className="aspect-video w-full object-contain transition-transform duration-500 hover:scale-[1.02]" src={active} alt={title} />
                </button>
                {images.length > 1 && (
                    <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                        {images.map((src, i) => (
                            <button key={i} type="button" onClick={() => setActive(src)}
                                className={`h-16 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition ${active === src ? 'border-yellow-400' : 'border-transparent opacity-50 hover:opacity-100'}`}>
                                <img className="h-full w-full object-cover object-top" src={src} alt={`${title} screenshot ${i + 1}`} />
                            </button>
                        ))}
                    </div>
                )}
                {lightboxIndex !== null && (
                    <Lightbox gallery={gallery} index={lightboxIndex} setIndex={setLightboxIndex}
                        onClose={closeLightbox} title={title} />
                )}
            </div>

            <div className="text-stone-900 lg:w-2/5 dark:text-white">
                {category && <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-amber-600 dark:text-yellow-400">{category}</p>}
                <h3 className="mb-4 text-3xl font-bold lg:text-4xl">{title}</h3>
                <p className="mb-4 text-stone-600 dark:text-stone-300">{subtitle}</p>
                {highlights.length > 0 && (
                    <ul className="mb-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                        {highlights.map((point, i) => (
                            <li key={i}>{point}</li>
                        ))}
                    </ul>
                )}
                {tags.length > 0 && (
                    <div className="mb-6 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <span key={tag} className="rounded-full border border-stone-300 bg-stone-100 px-3 py-1 text-xs dark:border-white/20 dark:bg-white/5">{tag}</span>
                        ))}
                    </div>
                )}
                {(demo || github) && (
                    <div className="flex flex-wrap gap-4">
                        {demo && (
                            <a href={demo} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-lg bg-yellow-400 px-5 py-2 text-sm font-semibold text-black transition hover:bg-yellow-300">
                                Live Demo <FaArrowUpRightFromSquare />
                            </a>
                        )}
                        {github && (
                            <a href={github} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-lg border border-stone-300 px-5 py-2 text-sm font-semibold transition hover:bg-stone-100 dark:border-white/30 dark:hover:bg-white/10">
                                <FaGithub /> GitHub
                            </a>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
export default Card;