import Link from 'next/link';

const detailedProjects = [
    {
        id: "ws-architecture",
        title: "WS Architecture (MERN Stack Admin Panel)",
        category: "Full-Stack Architecture & Real-Time Data",
        description: "An advanced MERN-stack administrative management console engineered with deep MongoDB integration and low-latency real-time data processing engines.",
        longDetails: "Optimized for complex administrative workflows, featuring specialized dashboard APIs, high-integrity data pipelines, and fluid rendering parameters that drastically reduce transactional query lag.",
        tech: ["Next.js", "MongoDB", "Tailwind CSS", "Dashboard API", "Node.js", "Express.js"],
        features: ["Real-Time Workflow Synchronization", "High-Performance Aggregation Pipelines", "Dynamic Analytics Overlays"],
        liveLink: "https://final-ws-website.vercel.app/",
        githubLink: "#"
    },
    {
        id: "hmo-systems",
        title: "HMO Systems Business Portal",
        category: "Enterprise Agency Production Deployment",
        description: "A production-grade, highly responsive, and search-optimized flagship portal tailored for professional client acquisition and fast performance architectures.",
        longDetails: "Architected the core UI/UX matrix to achieve top-tier Core Web Vitals optimization, clean responsive layouts, and robust system component rendering across modern edge environments.",
        tech: ["Next.js", "Responsive Design", "SEO Engineering", "Tailwind CSS", "Deployment Scaling"],
        features: ["Absolute Fluid Interface Breakpoints", "Search Engine Schema Optimization", "Optimized Asset Bundling Layers"],
        liveLink: "https://hmosystems.com/",
        githubLink: "#"
    }
];

export default function ProjectsPage() {
    return (
        <main className="max-w-5xl mx-auto px-4 py-12 space-y-16 transition-colors duration-300">

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes subtlePulse {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        .hover-card-glow:hover {
          box-shadow: 0 22px 45px -15px rgba(59, 130, 246, 0.07);
        }
        .dark .hover-card-glow:hover {
          box-shadow: 0 22px 45px -15px rgba(59, 130, 246, 0.14);
        }
      `}} />

            <div className="space-y-4 text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white transition-colors">
                    Verified <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Production Deployments</span>
                </h1>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-base md:text-lg transition-colors">
                    A targeted look into active web infrastructure—covering custom administrative analytical engines and polished business scaling portals.
                </p>
            </div>

            <div className="flex flex-col gap-10">
                {detailedProjects.map((project) => (
                    <div
                        key={project.id}
                        className="group hover-card-glow bg-white dark:bg-[#121214] border border-gray-200/90 dark:border-gray-800/80 rounded-3xl p-6 md:p-8 transition-all duration-300 hover:border-blue-300/80 dark:hover:border-blue-500/30 hover:-translate-y-1"
                    >
                        <div className="flex items-center justify-between gap-4 mb-5">
                            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 px-3.5 py-1.5 rounded-xl transition-colors">
                                {project.category}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                            <div className="lg:col-span-7 space-y-4">
                                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400 duration-300">
                                    {project.title}
                                </h2>
                                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed transition-colors">
                                    {project.description}
                                </p>
                                <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm leading-relaxed border-l-2 border-blue-500/50 dark:border-zinc-700 pl-4 transition-colors">
                                    {project.longDetails}
                                </p>
                            </div>

                            <div className="lg:col-span-5 bg-gray-50 dark:bg-zinc-900/40 border border-transparent dark:border-zinc-800/60 rounded-2xl p-5 space-y-3 transition-all duration-300">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                                    Production Engineering Benchmarks
                                </h4>
                                <ul className="space-y-2.5">
                                    {project.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-gray-700 dark:text-gray-300 font-medium leading-tight">
                                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-1.5 shrink-0 animate-pulse" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-100 dark:border-zinc-800/60 transition-colors">
                            {project.tech.map((tech, index) => (
                                <span
                                    key={index}
                                    className="px-3.5 py-1.5 bg-gray-100 dark:bg-[#1a1a1e] text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-lg border border-transparent dark:border-zinc-800/80 transition-all hover:scale-105 duration-200"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center gap-6 mt-6 pt-2">
                            <Link
                                href={project.liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
                            >
                                Launch Live Application
                                <span className="ml-1.5 group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                            </Link>
                            <Link
                                href={project.githubLink}
                                target="_blank"
                                className="inline-flex items-center text-sm font-medium text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
                            >
                                Source Repository
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            <div className="text-center bg-gray-50 dark:bg-[#121214] border border-gray-200/60 dark:border-gray-800/60 rounded-3xl p-8 space-y-4 transition-all duration-300">
                <h3 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    Want to deploy a high-performance system for your venture?
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto transition-colors">
                    Let’s set up a technical roadmap under HMO Systems to spec out advanced database integrations or production interfaces.
                </p>
                <Link
                    href="mailto:suhaibq55@gmail.com"
                    className="inline-block px-6 py-2.5 bg-gray-900 text-white dark:bg-white dark:text-gray-900 rounded-full text-sm font-semibold hover:bg-gray-800 dark:hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 shadow-sm"
                >
                    Initiate Briefing
                </Link>
            </div>

        </main>
    );
}