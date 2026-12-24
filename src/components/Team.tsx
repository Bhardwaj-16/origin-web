"use client";

import { motion } from "motion/react";
import Image from "next/image";

const team: {
    name: string;
    role: string;
    image: string;
    links: {
        website: string;
        github: string;
        linkedin: string;
    };
}[] = [
    {
        name: "Bhardwaj Prasad Sutara",
        role: "Chief Executive Officer, Founder",
        image: "/me.png",
        links: {
            website: "https://bhardwaj-prasad.vercel.app/",
            github: "https://github.com/Bhardwaj-16/",
            linkedin: "https://www.linkedin.com/in/bhardwaj-s-origin",
        },
    },
    {
        name: "Dishant Singh",
        role: "Full Stack Web Developer",
        image: "/dishant.jpg",
        links: {
            website: "https://portfolio-dishant-singh.vercel.app/",
            github: "https://github.com/DishantSingh-Inventor",
            linkedin: "https://www.linkedin.com/in/dishant-singh-2b8090397/",
        },
    },
    {
        name: "Avika Jugran",
        role: "Content Writer, Co-Founder",
        image: "/aj.webp",
        links: {
            website: "https://avikajugran.dino.icu/",
            github: "https://github.com/AvikaJugran",
            linkedin: "https://www.linkedin.com/in/avikajugran/",
        },
    },
];

const linkIcons = {
    website: (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current stroke-2">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.2 2.4 3.3 5.4 3.3 9s-1.1 6.6-3.3 9c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z" />
        </svg>
    ),
    github: (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.55 9.55 0 0 1 12 7.85a9.5 9.5 0 0 1 2.5.34c1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
    ),
    linkedin: <span aria-hidden="true" className="text-sm font-bold leading-none">in</span>,
};

export function Team() {
    return (
        <section id="team" className="py-32 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 md:mb-24 text-center">
                    <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-4">Our Team</h2>
                    <p className="text-muted text-lg max-w-2xl mx-auto">Led by teens</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, index) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative flex flex-col items-center text-center"
                        >
                            <div className="relative w-full aspect-[4/5] mb-6 rounded-2xl overflow-hidden bg-surface border border-border">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 ring-1 ring-inset ring-accent/0 group-hover:ring-accent/50 transition-all duration-300 rounded-2xl pointer-events-none"/>
                                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
                            </div>

                            <h3 className="text-xl font-medium mb-1">
                                {member.name}
                            </h3>
                            <p className="text-muted text-sm font-mono">{member.role}</p>
                            <div className="mt-4 flex items-center gap-3">
                                {(Object.keys(member.links) as Array<keyof typeof member.links>).map((type) => (
                                    <a
                                        key={type}
                                        href={member.links[type]}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${member.name} ${type}`}
                                        className="flex size-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                                    >
                                        {linkIcons[type]}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
