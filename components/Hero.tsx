import Link from 'next/link';

const Hero = () => {
    return (
        <section className="pt-4 pb-20 md:pt-8 md:pb-32 flex flex-col items-center text-center space-y-8">

            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-sm font-medium border border-blue-100 dark:border-blue-900/50 transition-colors">
                Available for new projects
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white tracking-tight max-w-3xl transition-colors">
                Building Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Solutions</span> that Scale
            </h1>

            <p className="max-w-2xl text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed transition-colors">
                Hi, I'm <strong className="text-gray-900 dark:text-white font-semibold">Muhammad Suhaib Qureshi</strong>. A Full-Stack Developer specializing in the MERN Stack and Next.js. I transform complex business ideas into high-performance web applications.
            </p>

            <div className="flex gap-4 pt-4">
                <Link
                    href="#projects"
                    className="px-8 py-3 bg-gray-900 text-white dark:bg-white dark:text-gray-900 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-gray-200/50 dark:shadow-none"
                >
                    View Projects
                </Link>
                <Link
                    href="/contact"
                    className="px-8 py-3 bg-white text-gray-900 dark:bg-transparent dark:text-white border border-gray-200 dark:border-gray-800 rounded-full font-medium hover:bg-gray-50 dark:hover:bg-gray-900 transition-all hover:scale-105 active:scale-95"
                >
                    Contact Me
                </Link>
            </div>
        </section>
    );
};

export default Hero;