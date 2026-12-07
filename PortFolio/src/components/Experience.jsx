import { motion } from 'framer-motion'
import { EXPERIENCES } from '../constants'

const Experience = () => {
    return (
        <div className='container mx-auto' id='experience'>
            <h2 className='mb-12 mt-20 text-center text-4xl font-semibold'>Experience</h2>
            <div className='mx-2 flex flex-col gap-8 lg:px-20'>
                {EXPERIENCES.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className='flex flex-col rounded-xl bg-gradient-to-b from-zinc-900 to-zinc-950 p-6 lg:flex-row lg:gap-8'>
                        <p className='mb-2 text-sm font-semibold text-yellow-400 lg:w-1/4'>{exp.year}</p>
                        <div className='lg:w-3/4'>
                            <h3 className='text-2xl font-semibold'>{exp.role}</h3>
                            <p className='mb-4 text-stone-400'>{exp.company}</p>
                            <ul className='mb-4 list-disc space-y-2 pl-5 text-sm leading-relaxed'>
                                {exp.points.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                            <div className='flex flex-wrap gap-2'>
                                {exp.technologies.map((tech) => (
                                    <span key={tech} className='rounded-full border border-white/30 px-2 py-0.5 text-xs'>{tech}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default Experience
