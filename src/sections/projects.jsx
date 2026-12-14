
import { useCallback, useEffect, useRef, useState } from "react";

import {
    SiReact,
    SiVite,
    SiTypescript,
    SiNodedotjs,
    SiExpress,
    SiSocketdotio,
    SiMongodb,
    SiPython,
    SiHtml5,
    SiCss,
    SiJavascript,
    SiPostgresql,
    SiPhp,
    SiMysql,
    SiGithub,
    SiFlask
} from "react-icons/si";

import {
    FiExternalLink,
    FiCode,
    FiYoutube,
    FiChevronLeft,
    FiChevronRight,
    FiX
} from "react-icons/fi";

import { BsDatabaseFill } from "react-icons/bs";

import { motion } from "framer-motion";

import {
    fadeUp,
    staggerContainer
} from "../animations/animations";

import "../styles/projects.css";

/* =====================================
   PROJECT IMAGES
===================================== */

// EasyLaundry
import easyLaundryHome from "../assets/projects/easylaundry/home-easylaundry.jpg";
import easyLaundryLogin from "../assets/projects/easylaundry/login.jpg";
import easyLaundryDashboard from "../assets/projects/easylaundry/user-dashboard.jpg";
import easyLaundryBooking from "../assets/projects/easylaundry/book-a-service.jpg";
import easyLaundryOrders from "../assets/projects/easylaundry/order-management.jpg";
import easyLaundryAI from "../assets/projects/easylaundry/ai-assistant.jpg";

// MollyTech Service Desk
import serviceDeskHome from "../assets/projects/service-desk/home-service-desk.jpg";
import serviceDeskLogin from "../assets/projects/service-desk/login.jpg";
import serviceDeskForgotPassword from "../assets/projects/service-desk/forgot-password.jpg";
import serviceDeskPasswordReset from "../assets/projects/service-desk/password-reset.jpg";
import serviceDeskDashboard from "../assets/projects/service-desk/user-dashboard.jpg";
import serviceDeskUserTickets from "../assets/projects/service-desk/user-ticket-center.jpg";
import serviceDeskTicketCenter from "../assets/projects/service-desk/ticket-center.jpg";
import serviceDeskAccessRequests from "../assets/projects/service-desk/access-requests.jpg";
import serviceDeskAnnouncements from "../assets/projects/service-desk/announcements.jpg";
import serviceDeskMessages from "../assets/projects/service-desk/messages.jpg";
import serviceDeskResolved from "../assets/projects/service-desk/ticket-resolved.jpg";

// MollyTech Inventory Analytics
import inventoryHome from "../assets/projects/inventory/home-inventory-analytics.jpg";
import inventoryLogin from "../assets/projects/inventory/login.jpg";
import inventoryProducts from "../assets/projects/inventory/product-listing.jpg";
import inventorySales from "../assets/projects/inventory/sales.jpg";
import inventoryArchives from "../assets/projects/inventory/archives.jpg";
import inventoryForgotPassword from "../assets/projects/inventory/forgot-password.jpg";
import inventoryEmailReset from "../assets/projects/inventory/email-reset-link.jpg";

// Barangay Management System
import barangayHome from "../assets/projects/barangay/home-barangay-management.jpg";
import barangayUserDashboard from "../assets/projects/barangay/user-dashboard.jpg";
import barangayUserServices from "../assets/projects/barangay/user-services.jpg";
import barangayServices from "../assets/projects/barangay/services.jpg";
import barangayOfficials from "../assets/projects/barangay/officials.jpg";
import barangayOfficialsManagement from "../assets/projects/barangay/barangay-officials.jpg";
import barangayAdminDashboard from "../assets/projects/barangay/admin-dashboard.jpg";

// Dormitory Management System
import dormitoryImage from "../assets/projects/dormitory/home-dormitory-management.jpg";


/* =====================================
   PROJECT DATA
===================================== */

const projects = [
    {
        id: 1,
        title: "EasyLaundry",
        description:
            "A full-stack laundry management platform designed to streamline laundry operations through online service booking, order scheduling, real-time status tracking, and administrative dashboards. Features include a built-in interactive chatbot, automated email notifications, Google authentication, and role-based access for customers, staff, and administrators.",
        stack: [
            { name: "React", icon: SiReact },
            { name: "TypeScript", icon: SiTypescript },
            { name: "Vite", icon: SiVite },
            { name: "Node.js", icon: SiNodedotjs },
            { name: "Express", icon: SiExpress },
            { name: "PostgreSQL", icon: SiPostgresql },
            { name: "Socket.IO", icon: SiSocketdotio }
        ],
        github: "https://github.com/Mollytovvv/EasyLaundry",
        live: "https://easylaundry.pages.dev",
        images: [
            easyLaundryHome,
            easyLaundryLogin,
            easyLaundryDashboard,
            easyLaundryBooking,
            easyLaundryOrders,
            easyLaundryAI
        ],
        imageClass: "easylaundry-image"
    },

    {
        id: 2,
        title: "MollyTech Service Desk",
        description:
            "A full-stack IT service desk platform engineered to simulate a real-world technical support environment. The system manages the complete support workflow from ticket submission and administrative assignment to technician handling, real-time messaging, notifications, and ticket resolution across user, IT support, technician, and administrator roles.",
        stack: [
            { name: "React", icon: SiReact },
            { name: "Vite", icon: SiVite },
            { name: "Node.js", icon: SiNodedotjs },
            { name: "Express", icon: SiExpress },
            { name: "Socket.IO", icon: SiSocketdotio },
            { name: "MongoDB", icon: SiMongodb }
        ],
        github: "https://github.com/Mollytovvv/MollyTech-Service-Desk",
        demo: "https://youtu.be/_bTyL3zbJE0",
        live: "https://mollytech-service-desk.ralphmolina.dev/",
        images: [
            serviceDeskHome,
            serviceDeskLogin,
            serviceDeskForgotPassword,
            serviceDeskPasswordReset,
            serviceDeskDashboard,
            serviceDeskUserTickets,
            serviceDeskTicketCenter,
            serviceDeskAccessRequests,
            serviceDeskAnnouncements,
            serviceDeskMessages,
            serviceDeskResolved
        ],
        imageClass: "service-desk-image"
    },

    {
        id: 3,
        title: "MollyTech Inventory Analytics",
        description:
            "A web-based inventory and business analytics system built for a small buy-and-sell operation. The system automates inventory tracking, sales records, revenue and profit calculations, and presents business performance through an analytics dashboard.",
        stack: [
            { name: "Python", icon: SiPython },
            { name: "Flask", icon: SiFlask },
            { name: "HTML5", icon: SiHtml5 },
            { name: "CSS3", icon: SiCss },
            { name: "JavaScript", icon: SiJavascript },
            { name: "PostgreSQL", icon: SiPostgresql }
        ],
        github: "https://github.com/Mollytovvv/MollyTech-Inventory-Analytics-System",
        demo: "https://youtu.be/4bUfA9BGEfk",
        live: "https://mollytech-inventory-analytics.ralphmolina.dev/login",
        images: [
            inventoryHome,
            inventoryLogin,
            inventoryProducts,
            inventorySales,
            inventoryArchives,
            inventoryForgotPassword,
            inventoryEmailReset
        ],
        imageClass: "inventory-image"
    },

    {
        id: 4,
        title: "Barangay Management System",
        description:
            "A full-stack Barangay Management System developed for Barangay Manresa in Quezon City to streamline resident services, document requests, complaint handling, announcements, and administrative records through a centralized web-based platform.",
        stack: [
            { name: "HTML5", icon: SiHtml5 },
            { name: "CSS3", icon: SiCss },
            { name: "JavaScript", icon: SiJavascript },
            { name: "PHP", icon: SiPhp },
            { name: "MySQL", icon: SiMysql }
        ],
        github: "https://github.com/Mollytovvv/Barangay-Management-System",
        demo: "https://youtu.be/GhK7YNUlTw4",
        images: [
            barangayHome,
            barangayUserDashboard,
            barangayUserServices,
            barangayServices,
            barangayOfficials,
            barangayOfficialsManagement,
            barangayAdminDashboard
        ],
        imageClass: "barangay-image"
    },

    {
        id: 5,
        title: "Dormitory Management System",
        description:
            "A C# desktop application developed to manage dormitory-related records, including tenant information and room assignments.",
        stack: [
            { name: "C#", icon: FiCode },
            { name: "SQL Server", icon: BsDatabaseFill }
        ],
        github: "https://github.com/Mollytovvv/Dormitory-Management-System",
        demo: "https://youtu.be/ICBxDq11q1I",
        images: [dormitoryImage],
        imageClass: "dormitory-image"
    }
];


export default function Projects() {

    /* =====================================
       GALLERY STATE
    ===================================== */

    const [selectedProjectId, setSelectedProjectId] = useState(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [previewIndices, setPreviewIndices] = useState({});

    const touchStartX = useRef(null);

    const selectedProject = projects.find(
        (project) => project.id === selectedProjectId
    );

    const currentImages = selectedProject?.images ?? [];


    /* =====================================
       OPEN / CLOSE GALLERY
    ===================================== */

    const openGallery = (project, imageIndex = 0) => {
        setSelectedProjectId(project.id);
        setActiveImageIndex(imageIndex);
    };

    const closeGallery = useCallback(() => {
        setSelectedProjectId(null);
        setActiveImageIndex(0);
        touchStartX.current = null;
    }, []);


    /* =====================================
       MODAL IMAGE NAVIGATION
    ===================================== */

    const showPreviousImage = useCallback(() => {
        if (!currentImages.length) return;

        setActiveImageIndex((current) =>
            current === 0
                ? currentImages.length - 1
                : current - 1
        );
    }, [currentImages]);

    const showNextImage = useCallback(() => {
        if (!currentImages.length) return;

        setActiveImageIndex((current) =>
            (current + 1) % currentImages.length
        );
    }, [currentImages]);


    /* =====================================
       CARD IMAGE NAVIGATION
    ===================================== */

    const showPreviousPreview = (project) => {
        setPreviewIndices((current) => {
            const index = current[project.id] ?? 0;

            return {
                ...current,
                [project.id]: index === 0
                    ? project.images.length - 1
                    : index - 1
            };
        });
    };

    const showNextPreview = (project) => {
        setPreviewIndices((current) => {
            const index = current[project.id] ?? 0;

            return {
                ...current,
                [project.id]: (index + 1) % project.images.length
            };
        });
    };


    /* =====================================
       TOUCH / SWIPE NAVIGATION
    ===================================== */

    const handleTouchStart = (event) => {
        touchStartX.current = event.touches[0].clientX;
    };

    const handlePreviewTouchEnd = (event, project) => {
        if (touchStartX.current === null) return;

        const difference =
            touchStartX.current - event.changedTouches[0].clientX;

        if (Math.abs(difference) > 50) {
            if (difference > 0) {
                showNextPreview(project);
            } else {
                showPreviousPreview(project);
            }
        }

        touchStartX.current = null;
    };

    const handleGalleryTouchEnd = (event) => {
        if (touchStartX.current === null) return;

        const difference =
            touchStartX.current - event.changedTouches[0].clientX;

        if (Math.abs(difference) > 50) {
            if (difference > 0) {
                showNextImage();
            } else {
                showPreviousImage();
            }
        }

        touchStartX.current = null;
    };


    /* =====================================
       KEYBOARD NAVIGATION
    ===================================== */

    useEffect(() => {
        if (!selectedProject) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeGallery();
            }

            if (event.key === "ArrowLeft") {
                showPreviousImage();
            }

            if (event.key === "ArrowRight") {
                showNextImage();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [
        selectedProject,
        closeGallery,
        showPreviousImage,
        showNextImage
    ]);


    /* =====================================
       CARD KEYBOARD ACCESSIBILITY
    ===================================== */

    const handleCardKeyDown = (event, project) => {
        if (
            event.target.closest("a, button") ||
            (event.key !== "Enter" && event.key !== " ")
        ) {
            return;
        }

        event.preventDefault();
        openGallery(project);
    };


    /* =====================================
       PROJECT SECTION
    ===================================== */

    return (
        <section
            id="projects"
            className="projects"
        >
            <div className="container">

                <div className="section-header">
                    <span className="section-label">
                        Portfolio
                    </span>

                    <h2>
                        Projects
                    </h2>

                    <p>
                        A collection of software projects I've designed and developed across web, desktop, database, and analytics applications.
                    </p>
                </div>


                {/* PROJECT GRID */}

                <motion.div
                    className="projects-grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{
                        once: true,
                        amount: 0.1
                    }}
                >
                    {projects.map((project) => {

                        const imageCount = project.images.length;
                        const previewIndex = previewIndices[project.id] ?? 0;

                        return (
                            <motion.article
                                key={project.id}
                                className="project-card"
                                variants={fadeUp}
                                whileHover={{
                                    y: -6
                                }}
                                transition={{
                                    duration: 0.25
                                }}
                                tabIndex={0}
                                role="button"
                                aria-label={`View ${project.title} screenshots`}
                                onClick={(event) => {
                                    if (event.target.closest("a, button")) {
                                        return;
                                    }

                                    openGallery(project);
                                }}
                                onKeyDown={(event) =>
                                    handleCardKeyDown(event, project)
                                }
                            >

                                {/* PROJECT PREVIEW */}

                                <div
                                    className={`project-preview ${project.imageClass || ""}`}
                                    onTouchStart={handleTouchStart}
                                    onTouchEnd={(event) =>
                                        handlePreviewTouchEnd(event, project)
                                    }
                                >
                                    {imageCount > 0 ? (
                                        <>
                                            <img
                                                src={project.images[previewIndex]}
                                                alt={`${project.title} screenshot ${previewIndex + 1}`}
                                                loading="lazy"
                                            />

                                            {imageCount > 1 && (
                                                <>
                                                    <button
                                                        type="button"
                                                        className="project-gallery-arrow previous"
                                                        aria-label="Previous screenshot"
                                                        onClick={(event) => {
                                                            event.stopPropagation();
                                                            showPreviousPreview(project);
                                                        }}
                                                    >
                                                        <FiChevronLeft />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="project-gallery-arrow next"
                                                        aria-label="Next screenshot"
                                                        onClick={(event) => {
                                                            event.stopPropagation();
                                                            showNextPreview(project);
                                                        }}
                                                    >
                                                        <FiChevronRight />
                                                    </button>
                                                </>
                                            )}

                                            <div className="project-preview-hint">
                                                <span>
                                                    View screenshots
                                                </span>
                                            </div>

                                            {imageCount > 1 && (
                                                <div className="project-image-count">
                                                    <span>
                                                        {previewIndex + 1} / {imageCount}
                                                    </span>
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <span>
                                            Project Preview
                                        </span>
                                    )}
                                </div>


                                {/* PROJECT CONTENT */}

                                <div className="project-content">

                                    <h3>
                                        {project.title}
                                    </h3>

                                    <p>
                                        {project.description}
                                    </p>


                                    {/* TECHNOLOGY STACK */}

                                    <div className="project-stack">
                                        {project.stack.map((tech) => {
                                            const Icon = tech.icon;

                                            return (
                                                <span key={tech.name}>
                                                    <Icon />
                                                    {tech.name}
                                                </span>
                                            );
                                        })}
                                    </div>


                                    {/* PROJECT ACTIONS */}

                                    <div className="project-actions">

                                        <a
                                            href={project.github || undefined}
                                            target="_blank"
                                            rel="noreferrer"
                                            className={!project.github ? "disabled" : ""}
                                            aria-disabled={!project.github}
                                            onClick={(event) => {
                                                event.stopPropagation();

                                                if (!project.github) {
                                                    event.preventDefault();
                                                }
                                            }}
                                        >
                                            <SiGithub />
                                            GitHub
                                        </a>

                                        <a
                                            href={project.demo || undefined}
                                            target="_blank"
                                            rel="noreferrer"
                                            className={`demo-video ${!project.demo ? "disabled" : ""}`}
                                            aria-disabled={!project.demo}
                                            onClick={(event) => {
                                                event.stopPropagation();

                                                if (!project.demo) {
                                                    event.preventDefault();
                                                }
                                            }}
                                        >
                                            <FiYoutube />
                                            Demo Video
                                        </a>

                                        <a
                                            href={project.live || undefined}
                                            target="_blank"
                                            rel="noreferrer"
                                            className={`live-application ${!project.live ? "disabled" : ""}`}
                                            aria-disabled={!project.live}
                                            onClick={(event) => {
                                                event.stopPropagation();

                                                if (!project.live) {
                                                    event.preventDefault();
                                                }
                                            }}
                                        >
                                            <FiExternalLink />
                                            Live Application
                                        </a>

                                    </div>

                                </div>

                            </motion.article>
                        );
                    })}
                </motion.div>

            </div>


            {/* =====================================
                RESPONSIVE IMAGE GALLERY
            ===================================== */}

            {selectedProject && (
                <div
                    className="project-lightbox"
                    onClick={closeGallery}
                >
                    <div
                        className="project-lightbox-content"
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${selectedProject.title} screenshot gallery`}
                        onClick={(event) => event.stopPropagation()}
                    >

                        {/* HEADER */}

                        <div className="project-lightbox-header">

                            <div>
                                <h3>
                                    {selectedProject.title}
                                </h3>

                                <span>
                                    Project Gallery
                                </span>
                            </div>

                            <button
                                type="button"
                                className="project-lightbox-close"
                                aria-label="Close gallery"
                                onClick={closeGallery}
                            >
                                <FiX />
                            </button>

                        </div>


                        {/* MAIN IMAGE */}

                        <div
                            className="project-lightbox-stage"
                            onTouchStart={handleTouchStart}
                            onTouchEnd={handleGalleryTouchEnd}
                        >

                            <img
                                src={currentImages[activeImageIndex]}
                                alt={`${selectedProject.title} screenshot ${activeImageIndex + 1}`}
                            />

                            {currentImages.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        className="project-lightbox-arrow previous"
                                        aria-label="Previous image"
                                        onClick={showPreviousImage}
                                    >
                                        <FiChevronLeft />
                                    </button>

                                    <button
                                        type="button"
                                        className="project-lightbox-arrow next"
                                        aria-label="Next image"
                                        onClick={showNextImage}
                                    >
                                        <FiChevronRight />
                                    </button>
                                </>
                            )}

                        </div>


                        {/* FOOTER */}

                        <div className="project-lightbox-footer">

                            <span className="project-lightbox-counter">
                                {activeImageIndex + 1} / {currentImages.length}
                            </span>

                            {currentImages.length > 1 && (
                                <div className="project-lightbox-thumbnails">

                                    {currentImages.map((image, index) => (
                                        <button
                                            key={`${selectedProject.id}-${index}`}
                                            type="button"
                                            className={
                                                activeImageIndex === index
                                                    ? "active"
                                                    : ""
                                            }
                                            aria-label={`View screenshot ${index + 1}`}
                                            aria-current={
                                                activeImageIndex === index
                                                    ? "true"
                                                    : undefined
                                            }
                                            onClick={() =>
                                                setActiveImageIndex(index)
                                            }
                                        >
                                            <img
                                                src={image}
                                                alt=""
                                                loading="lazy"
                                            />
                                        </button>
                                    ))}

                                </div>
                            )}

                        </div>

                    </div>
                </div>
            )}

        </section>
    );
}
