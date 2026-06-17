import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="w-full border-t border-gray-200 dark:border-gray-800/60 bg-white dark:bg-[#09090b] py-8 mt-auto transition-colors duration-300">
            <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">

                <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors">
                    © {new Date().getFullYear()} Muhammad Suhaib Qureshi. All rights reserved.
                </p>

                <div className="flex items-center gap-6">
                    <FooterLink href="https://github.com/SuhaibQureshi44" label="GitHub" />
                    <FooterLink href="https://www.linkedin.com/in/suhaib-qureshi-57150b2a5/" label="LinkedIn" />
                    <FooterLink href="mailto:suhaibq55@gmail.com" label="Email" />
                </div>
            </div>
        </footer>
    );
};

const FooterLink = ({ href, label }: { href: string; label: string }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
    >
        {label}
    </a>
);

export default Footer;