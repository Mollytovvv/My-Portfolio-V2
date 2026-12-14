
import "../styles/skills.css";

import { motion } from "framer-motion";
import {
    fadeUp,
    staggerContainer
} from "../animations/animations";

import {
    HiOutlineCodeBracket,
    HiOutlineServerStack,
    HiOutlineCircleStack,
    HiOutlineWrenchScrewdriver,
    HiOutlinePuzzlePiece
} from "react-icons/hi2";

import {
    SiReact,
    SiVite,
    SiTypescript,
    SiHtml5,
    SiCss,
    SiJavascript,
    SiNodedotjs,
    SiExpress,
    SiSocketdotio,
    SiPhp,
    SiPython,
    SiFlask,
    SiMongodb,
    SiMysql,
    SiPostgresql,
    SiLaravel,
    SiGraphql,
    SiSupabase,
    SiVercel,
    SiXampp
} from "react-icons/si";

import {
    FaGitAlt,
    FaGithub,
    FaDatabase,
    FaKey,
    FaShieldAlt,
    FaEnvelope,
    FaComments,
    FaChartBar,
    FaCreditCard
} from "react-icons/fa";

import {
    FiCode,
    FiLayers
} from "react-icons/fi";

const skillGroups = [
    {
        title: "Languages",
        icon: HiOutlineCodeBracket,
        skills: [
            { name: "JavaScript", icon: SiJavascript },
            { name: "TypeScript", icon: SiTypescript },
            { name: "Python", icon: SiPython },
            { name: "C#", icon: FiCode },
            { name: "PHP", icon: SiPhp },
            { name: "SQL", icon: FaDatabase },
            { name: "Java", icon: FiCode }
        ]
    },

    {
        title: "Frontend",
        icon: FiLayers,
        skills: [
            { name: "React", icon: SiReact },
            { name: "Vite", icon: SiVite },
            { name: "HTML5", icon: SiHtml5 },
            { name: "CSS3", icon: SiCss },
            { name: "Framer Motion", icon: FiLayers }
        ]
    },

    {
        title: "Backend & APIs",
        icon: HiOutlineServerStack,
        skills: [
            { name: "Node.js", icon: SiNodedotjs },
            { name: "Express", icon: SiExpress },
            { name: "Laravel", icon: SiLaravel },
            { name: "REST APIs", icon: FiCode },
            { name: "GraphQL", icon: SiGraphql },
            { name: "Socket.IO", icon: SiSocketdotio }
        ]
    },

    {
        title: "Databases",
        icon: HiOutlineCircleStack,
        skills: [
            { name: "MongoDB", icon: SiMongodb },
            { name: "MySQL", icon: SiMysql },
            { name: "PostgreSQL", icon: SiPostgresql },
            { name: "Supabase", icon: SiSupabase },
            { name: "Microsoft SQL Server", icon: FaDatabase }
        ]
    },

    {
        title: "Tools & Platforms",
        icon: HiOutlineWrenchScrewdriver,
        skills: [
            { name: "Git", icon: FaGitAlt },
            { name: "GitHub", icon: FaGithub },
            { name: "Vercel", icon: SiVercel },
            { name: "XAMPP", icon: SiXampp },
            { name: "Visual Studio", icon: FiCode },
            { name: "SSMS", icon: FaDatabase }
        ]
    },

    {
        title: "Integrations & Features",
        icon: HiOutlinePuzzlePiece,
        skills: [
            { name: "JWT Authentication", icon: FaKey },
            { name: "Role-Based Access Control", icon: FaShieldAlt },
            { name: "Payment Gateway Integration", icon: FaCreditCard },
            { name: "Transactional Email", icon: FaEnvelope },
            { name: "Real-Time Messaging", icon: FaComments },
            { name: "Dashboard Analytics", icon: FaChartBar },
            { name: "KPI Cards", icon: FaChartBar }
        ]
    }
];

export default function Skills() {
    return (
        <section
            id="skills"
            className="skills"
        >
            <div className="container">

                <motion.div
                    className="section-header"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{
                        once: true,
                        amount: 0.2
                    }}
                >
                    <span className="section-label">
                        Technologies
                    </span>

                    <h2>
                        Technical Skills
                    </h2>

                    <p>
                        Programming languages, frontend and backend
                        technologies, databases, development tools,
                        and software integration capabilities I use
                        to build modern applications and solutions.
                    </p>
                </motion.div>

                <motion.div
                    className="skills-container"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{
                        once: true,
                        amount: 0.2
                    }}
                >
                    {skillGroups.map((group) => {
                        const GroupIcon = group.icon;

                        return (
                            <motion.article
                                key={group.title}
                                className="skill-card"
                                variants={fadeUp}
                                whileHover={{
                                    y: -10,
                                    scale: 1.015
                                }}
                            >
                                <div className="skill-card-header">

                                    <div className="skill-icon-wrapper">
                                        <GroupIcon className="skill-card-icon" />
                                    </div>

                                    <div className="skill-card-info">
                                        <h3>
                                            {group.title}
                                        </h3>
                                    </div>

                                </div>

                                <div className="skill-list">
                                    {group.skills.map((skill) => {
                                        const SkillIcon = skill.icon;

                                        return (
                                            <motion.span
                                                key={skill.name}
                                                className="skill-pill"
                                                whileHover={{
                                                    y: -3,
                                                    scale: 1.04
                                                }}
                                                whileTap={{
                                                    scale: 0.96
                                                }}
                                                transition={{
                                                    duration: 0.2
                                                }}
                                            >
                                                <SkillIcon />
                                                {skill.name}
                                            </motion.span>
                                        );
                                    })}
                                </div>

                            </motion.article>
                        );
                    })}
                </motion.div>

            </div>
        </section>
    );
}
