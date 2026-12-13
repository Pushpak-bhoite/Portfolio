import { PROFILE } from "../constants"
import profilePic from "../assets/projects/profile-pic-hero.jpg"
import { motion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa6'

const HeroSection = () => {
    return (
        <div className='relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32' id="hero">
            <div className='pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-yellow-400/10 blur-3xl' />
            <div className='pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl' />

            <div className='relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2'>
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className='order-2 text-center lg:order-1 lg:text-left'>
                    <span className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm'>
                        <span className='h-2 w-2 rounded-full bg-green-400' />
                        Software Engineer · 2.9+ years
                    </span>
                    <h1 className='mt-6 text-5xl font-bold uppercase tracking-wide md:text-6xl xl:text-7xl'>
                        {PROFILE.name}
                    </h1>
                    <p className='mt-4 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-2xl font-semibold text-transparent md:text-3xl'>
                        Backend &amp; GenAI Engineer
                    </p>
                    <p className='mx-auto mt-6 max-w-xl text-lg text-stone-400 lg:mx-0'>{PROFILE.info}</p>
                    <div className='mt-8 flex flex-wrap justify-center gap-4 lg:justify-start'>
                        <a href="#projects"
                            className='flex items-center gap-2 rounded-lg bg-yellow-400 px-6 py-3 font-semibold text-black transition hover:bg-yellow-300'>
                            View Projects <FaArrowRight />
                        </a>
                        <a href="#contact"
                            className='rounded-lg border border-white/30 px-6 py-3 font-semibold transition hover:bg-white/10'>
                            Contact Me
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className='order-1 flex justify-center lg:order-2 lg:justify-end'>
                    <div className='relative'>
                        <div className='absolute -inset-3 rounded-3xl bg-gradient-to-tr from-yellow-400/40 to-sky-500/30 blur-2xl' />
                        <img src={profilePic} alt={PROFILE.name}
                            className='relative w-64 rounded-3xl border border-white/10 object-cover shadow-2xl sm:w-72 lg:w-96' />
                        <div className='absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-yellow-400/40 bg-black/80 px-4 py-2 text-sm font-semibold text-yellow-400 backdrop-blur'>
                            🏆 Standout Performer 2026
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default HeroSection
