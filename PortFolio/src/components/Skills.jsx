import React from 'react';
import { SKILLS } from "../constants"
import { motion } from 'framer-motion';

const gridVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
}
const panelVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut', staggerChildren: 0.04, delayChildren: 0.1 } },
}
const tileVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.25, ease: 'easeOut' } },
}

// Bento layout on large screens: each row's spans add up to 10.
const LAYOUT = {
    'LLMs & Agents': { span: 'lg:col-span-6', cols: 'grid-cols-2 sm:grid-cols-3' },
    'RAG & Vector Search': { span: 'lg:col-span-4', cols: 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-2' },
    'Backend': { span: 'lg:col-span-6', cols: 'grid-cols-2 sm:grid-cols-3' },
    'Frontend': { span: 'lg:col-span-4', cols: 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-2' },
    'Data & DevOps': { span: 'lg:col-span-10', cols: 'grid-cols-2 sm:grid-cols-5' },
}

const Skills = () => {
    return (
        <div className='container mx-auto px-4' id="skills">
            <h2 className='mb-4 mt-20 text-center text-4xl font-semibold'>Skills</h2>
            <p className='mx-auto mb-4 max-w-2xl text-center text-stone-600 dark:text-stone-400'>
                Python full-stack engineer focused on Generative AI, from LLM agents and RAG pipelines to the APIs and interfaces around them.
            </p>
            <p className='mb-12 flex items-center justify-center gap-2 text-xs text-stone-500 dark:text-stone-400'>
                <span className='h-2.5 w-2.5 rounded-full bg-yellow-400' /> Core skills
            </p>
            <motion.div
                initial="hidden"
                whileInView="visible"
                variants={gridVariants}
                viewport={{ once: true, amount: 0.15 }}
                className='grid grid-cols-1 gap-5 lg:grid-cols-10'>
                {SKILLS.map((group) => {
                    const layout = LAYOUT[group.category] ?? { span: 'lg:col-span-5', cols: 'grid-cols-2 sm:grid-cols-4' }
                    return (
                        <motion.div
                            key={group.category}
                            variants={panelVariants}
                            className={`group/panel relative overflow-hidden rounded-2xl border border-stone-200 bg-white p-5 shadow-lg shadow-stone-200/50 transition-colors duration-300 hover:border-yellow-400/60 lg:p-6 dark:border-white/10 dark:bg-gradient-to-b dark:from-zinc-900 dark:to-zinc-950 dark:shadow-none dark:hover:border-yellow-400/40 ${layout.span}`}>
                            <div className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-0 transition-opacity duration-300 group-hover/panel:opacity-100' />
                            <div className='mb-5 flex items-baseline justify-between gap-4'>
                                <div>
                                    <h3 className='text-sm font-semibold uppercase tracking-wider text-amber-600 dark:text-yellow-400'>{group.category}</h3>
                                    <p className='mt-1 text-sm text-stone-500 dark:text-stone-400'>{group.description}</p>
                                </div>
                                <span className='shrink-0 text-xs font-medium text-stone-400 dark:text-stone-500'>
                                    {String(group.skills.length).padStart(2, '0')}
                                </span>
                            </div>
                            <div className={`grid gap-3 ${layout.cols}`}>
                                {group.skills.map((skill) => (
                                    <motion.div
                                        key={skill.name}
                                        variants={tileVariants}
                                        className={`group/tile relative flex flex-col items-center gap-2 rounded-xl border px-3 py-5 text-center transition duration-200 hover:-translate-y-1 hover:shadow-md dark:hover:shadow-none ${skill.core
                                            ? 'border-yellow-400/70 bg-yellow-50/70 hover:border-yellow-400 dark:border-yellow-400/30 dark:bg-yellow-400/[0.06] dark:hover:border-yellow-400/60'
                                            : 'border-stone-200 bg-stone-50 hover:border-stone-300 hover:bg-white dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-white/20 dark:hover:bg-white/[0.06]'}`}>
                                        {skill.core && (
                                            <span className='absolute right-2 top-2 h-2 w-2 rounded-full bg-yellow-400' title='Core skill' />
                                        )}
                                        <div className='text-4xl transition-transform duration-200 group-hover/tile:scale-110'>
                                            {skill.icon}
                                        </div>
                                        <span className='text-sm font-semibold text-stone-900 lg:text-base dark:text-white'>{skill.name}</span>
                                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${skill.core
                                            ? 'bg-yellow-400 text-black'
                                            : 'bg-yellow-400/15 text-amber-700 dark:text-yellow-300'}`}>
                                            {skill.experience}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )
                })}
            </motion.div>
        </div>
    )
}


export default Skills;