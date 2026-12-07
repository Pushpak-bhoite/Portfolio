import { useState } from 'react'

const Card = ({ image, images = [], title, subtitle, tags = [], demo, github }) => {
    const [active, setActive] = useState(image)

    return (
        <div className="m-4 block max-w-sm overflow-hidden rounded-lg ">
            <div className="relative">
                <img className="w-full" src={active} alt={title} />
                {images.length > 1 && (
                    <div className="mt-2 flex gap-2 overflow-x-auto">
                        {images.map((src, i) => (
                            <button key={i} type="button" onClick={() => setActive(src)}
                                className={`h-12 w-20 shrink-0 overflow-hidden rounded border-2 ${active === src ? 'border-white' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                                <img className="h-full w-full object-cover" src={src} alt={`${title} screenshot ${i + 1}`} />
                            </button>
                        ))}
                    </div>
                )}
                <div className="flex flex-col justify-between p-4 text-white ">
                    <h2 className="mb-2 text-2xl font-bold ">{title}</h2>
                    <p className="mb-4 text-sm font-medium ">{subtitle}</p>
                    {tags.length > 0 && (
                        <div className="mb-4 flex flex-wrap gap-2">
                            {tags.map((tag) => (
                                <span key={tag} className="rounded-full border border-white/30 px-2 py-0.5 text-xs">{tag}</span>
                            ))}
                        </div>
                    )}
                    {(demo || github) && (
                        <div className="flex gap-4 text-sm font-semibold">
                            {demo && <a href={demo} target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-300">Live Demo</a>}
                            {github && <a href={github} target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-300">GitHub</a>}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
export default Card;