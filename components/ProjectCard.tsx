import Link from 'next/link';

interface ProjectProps {
    title: string;
    description: string;
    tech: string[];
    link: string;
}

const ProjectCard = ({ title, description, tech, link }: ProjectProps) => {
    return (
        <div className="group bg-white dark:bg-[#121214] border border-gray-100 dark:border-gray-800/80 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl dark:hover:shadow-blue-500/5 hover:border-blue-100 dark:hover:border-blue-900/50 hover:-translate-y-1.5">

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {title}
            </h3>

            <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm leading-relaxed transition-colors">
                {description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
                {tech.map((t, index) => (
                    <span
                        key={index}
                        className="px-3 py-1 bg-gray-50 dark:bg-zinc-900 text-gray-600 dark:text-zinc-300 text-xs font-medium rounded-full border border-gray-100 dark:border-zinc-800 transition-colors"
                    >
                        {t}
                    </span>
                ))}
            </div>

            <Link
                href={link}
                target="_blank"
                className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
            >
                View Live Project
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
        </div>
    );
};

export default ProjectCard;