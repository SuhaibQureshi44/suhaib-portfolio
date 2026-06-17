import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import Hero from '../components/Hero';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-4 space-y-28 pt-2 pb-12 transition-colors duration-300">

      <Hero />

      <section className="text-center space-y-8">
        <div className="space-y-3">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight transition-colors">
            My Tech Stack
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto transition-colors">
            The reliable frameworks, languages, and database matrices I use to build full-scale platforms.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3.5 max-w-3xl mx-auto">
          {[
            "Next.js",
            "TypeScript",
            "React",
            "Node.js",
            "MongoDB",
            "Tailwind CSS",
            "Git"
          ].map((tech) => (
            <span
              key={tech}
              className="px-5 py-2.5 bg-gray-50 dark:bg-[#121214] text-gray-800 dark:text-gray-200 rounded-2xl text-sm font-semibold border border-gray-200/60 dark:border-zinc-800/80 hover:border-blue-500/40 dark:hover:border-blue-500/30 hover:bg-white dark:hover:bg-zinc-900 hover:scale-105 active:scale-98 transition-all duration-200 shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      <section id="projects" className="space-y-12">
        <div className="text-center md:text-left space-y-3">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight transition-colors">
            Selected Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl text-sm md:text-base transition-colors">
            A precise collection of web engineering infrastructure—ranging from custom real-time administrative panels to scalable business portals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="transition-all duration-300 hover:-translate-y-1"
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-[#121214] rounded-3xl p-8 md:p-14 text-center border border-gray-200/70 dark:border-gray-800/60 shadow-sm transition-all duration-300 space-y-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Ready to build something great?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-lg mx-auto text-sm md:text-base transition-colors">
            I'm currently accepting enterprise software builds and platform contracts. Let's turn your business workflows into optimized reality.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-full font-bold text-sm hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-md hover:shadow-lg hover:shadow-blue-600/10"
          >
            Send me an Email
          </Link>
        </div>
      </section>

    </main>
  );
}