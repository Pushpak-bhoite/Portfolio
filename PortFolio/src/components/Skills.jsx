import React from 'react';
import { SKILLS } from "../constants"
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.5 },
    },
}
const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
}
const Skills = () => {
    return (
        <div className='container mx-auto ' id="skills">
            <h2 className='mb-12 mt-20 text-center text-4xl '>Skills</h2>
            <motion.div
                initial="hidden"
                whileInView={'visible'}
                variants={containerVariants}
                viewport={{ once: true }}
                className='mx-2 flex flex-col rounded-xl border border-stone-200 bg-white px-4 py-10 shadow-lg shadow-stone-200/50 lg:px-20 dark:border-transparent dark:bg-gradient-to-b dark:from-zinc-900 dark:to-zinc-950 dark:shadow-none'>
                {SKILLS.map((skill, index) => (
                    <motion.div key={index}
                    variants={itemVariants}
                    className='mb-8 flex item-center justify-between'>
                        <div className='flex items-center'>
                            {skill.icon}
                            <h3 className='px-6 text-xl lg:text-3xl'>{skill.name}</h3>
                        </div>

                        <div className='text-md border-b-2 border-yellow-400 font-semibold lg:text-xl '>
                            <span>{skill.experience}</span>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    )
}


export default Skills;