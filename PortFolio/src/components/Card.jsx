import { useState } from 'react'
import { FaGithub, FaArrowUpRightFromSquare } from 'react-icons/fa6'

const Card = ({ image, images = [], title, category, subtitle, highlights = [], tags = [], demo, github }) => {
    const [active, setActive] = useState(image)

    return (
        <div className="flex flex-col gap-8 rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900 to-zinc-950 p-4 lg:flex-row-reverse lg:items-center lg:p-8">
            <div className="lg:w-3/5">
                <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                    <img className="aspect-video w-full object-contain transition-transform duration-500 hover:scale-[1.02]" src={active} alt={title} />
                </div>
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
            </div>

            <div className="text-white lg:w-2/5">
                {category && <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-yellow-400">{category}</p>}
                <h3 className="mb-4 text-3xl font-bold lg:text-4xl">{title}</h3>
                <p className="mb-4 text-stone-300">{subtitle}</p>
                {highlights.length > 0 && (
                    <ul className="mb-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-300">
                        {highlights.map((point, i) => (
                            <li key={i}>{point}</li>
                        ))}
                    </ul>
                )}
                {tags.length > 0 && (
                    <div className="mb-6 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <span key={tag} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs">{tag}</span>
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
                                className="flex items-center gap-2 rounded-lg border border-white/30 px-5 py-2 text-sm font-semibold transition hover:bg-white/10">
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