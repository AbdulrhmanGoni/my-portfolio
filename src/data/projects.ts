import denoKvEntriesTableImage from "../assets/projects-images/kv-entries-table-dark.webp";
import denoKvDisplayEntryDialogImage from "../assets/projects-images/display-kv-entry-dialog-dark.webp";
import denoKvBrowsingParamsDialogImage from "../assets/projects-images/browsing-params-dialog-dark.webp";
import denoKvAddEntryFormImage from "../assets/projects-images/add-kv-entry-form-dark.webp";
import denoKvEditEntryDialogImage from "../assets/projects-images/edit-kv-entry-dialog-dark.webp";
import denoKvEnqueueMessageDialogImage from "../assets/projects-images/enqueue-message-dialog-dark.webp";
import denoKvAtomicOperationsDialogImage from "../assets/projects-images/atomic-operations-dialog-dark.webp";
import denoKvWatchedKeysDialogImage from "../assets/projects-images/watched-keys-dialog-dark.webp";
import mechaAgentServerImage from "../assets/projects-images/mecha-agent.webp";
import mechaAgentClientImage from "../assets/projects-images/mecha-agent-client.webp";
import mechaAgentDocsImage from "../assets/projects-images/mecha-agent-docs.webp";
import mechaAgentInferenceClientImage from "../assets/projects-images/mecha-agent-inference-client.webp";
import llmsTdmServerImage from "../assets/projects-images/llms-tdm-server.webp";
import llmsTdmAppImage from "../assets/projects-images/llms-tdm-app.webp";
import amStoreClientImage from "../assets/projects-images/am-store-client.webp";
import amStoreAdminImage from "../assets/projects-images/am-store-admin.webp";
import amStoreServerImage from "../assets/projects-images/am-store-server.webp";
import amStoreLibraryImage from "../assets/projects-images/am-store-library.webp";

export type ProjectImage = {
    src: string;
    alt: string;
}

export type ProjectData = {
    name: string;
    description: string;
    image: string;
    imageAlt: string;
    techStack: string[];
    repoUrl: string;
    liveUrl?: string;
    docsUrl?: string;
}

export type Project =
    Pick<ProjectData, "name" | "description" | "docsUrl" | "liveUrl"> &
    Partial<Pick<ProjectData, "image" | "imageAlt" | "techStack" | "repoUrl">> &
    { images?: ProjectImage[]; components?: ProjectData[] }

export const projectsData: Project[] = [
    {
        name: "Deno KV GUI Client",
        description: "Open Source cross-platform desktop application client for browsing, managing, and performing CRUD operations on Deno KV databases with a modern user interface.",
        images: [
            {
                src: denoKvEntriesTableImage.src,
                alt: "KV entries table screenshot",
            },
            {
                src: denoKvDisplayEntryDialogImage.src,
                alt: "Display KV entry form screenshot",
            },
            {
                src: denoKvBrowsingParamsDialogImage.src,
                alt: "Browsing params dialog screenshot",
            },
            {
                src: denoKvAddEntryFormImage.src,
                alt: "Add KV entry form screenshot",
            },
            {
                src: denoKvEditEntryDialogImage.src,
                alt: "Edit KV entry form screenshot",
            },
            {
                src: denoKvEnqueueMessageDialogImage.src,
                alt: "Enqueue message dialog screenshot",
            },
            {
                src: denoKvAtomicOperationsDialogImage.src,
                alt: "Atomic operations dialog screenshot",
            },
            {
                src: denoKvWatchedKeysDialogImage.src,
                alt: "Watched keys dialog screenshot",
            },
        ],
        techStack: ["Deno", "Node", "TypeScript", "Electron", "Svelte", "SQLite", "Playwright test", "Vitest"],
        repoUrl: "https://github.com/AbdulrhmanGoni/denokv-gui-client",
        liveUrl: "https://abdulrhmangoni.github.io/denokv-gui-client/",
    },
    {
        name: "Mecha Agent Platform",
        description: "A comprehensive SaaS platform that enables users to create, customize, and deploy AI chatbots with custom knowledge bases.",
        docsUrl: "https://abdulrhmangoni.github.io/mecha_agent_docs/",
        liveUrl: "https://mecha-agent.netlify.app",
        components: [
            {
                name: "Mecha Agent Server",
                description: "Backend API handling agents, datasets, API keys, and AI inference.",
                image: mechaAgentServerImage.src,
                imageAlt: "Mecha Agent Server image",
                techStack: ["Deno", "Postgres", "Qdrant", "Hono", "Deno KV", "Docker", "Stripe"],
                repoUrl: "https://github.com/AbdulrhmanGoni/mecha_agent",
            },
            {
                name: "Mecha Agent Client",
                description: "Web application for managing agents, datasets, API keys with agent chat testing.",
                image: mechaAgentClientImage.src,
                imageAlt: "Mecha Agent Client screenshot",
                techStack: ["Svelte", "TypeScript", "Tailwind CSS", "Skeleton UI"],
                repoUrl: "https://github.com/AbdulrhmanGoni/mecha_agent_client",
            },
            {
                name: "Mecha Agent Documentation",
                description: "Documentation site with onboarding guide and inference client integration instructions for developers",
                image: mechaAgentDocsImage.src,
                imageAlt: "Mecha Agent Documentation screenshot",
                techStack: ["Docusaurus", "React", "MDX"],
                repoUrl: "https://github.com/AbdulrhmanGoni/mecha_agent_docs",
            },
            {
                name: "Mecha Agent Inference Client",
                description: "A package that provides a chat UI client you can put into your own web apps so people on the internet can interact and chat with your agents through it.",
                image: mechaAgentInferenceClientImage.src,
                imageAlt: "Mecha Agent Inference Client screenshot",
                techStack: ["TypeScript", "Next.js", "Sveltekit"],
                repoUrl: "https://github.com/AbdulrhmanGoni/mecha_agent_inference_client",
            }
        ]
    },
    {
        name: "LLMs Training Dataset Manager",
        description: "A web application designed for creating, managing, exporting training datasets in various formats optimized for Large Language Models and RAG systems.",
        components: [
            {
                name: "LLMs TDM Server",
                description: "Backend API for datasets managing, processing, and format conversion.",
                image: llmsTdmServerImage.src,
                imageAlt: "LLMs TDM Server image",
                techStack: ["Bun", "MongoDB", "Docker", "TypeScript"],
                repoUrl: "https://github.com/abdulrhmangoni/LLMs-TDM-Server",
            },
            {
                name: "LLMs TDM Application",
                description: "Web interface for managing datasets",
                image: llmsTdmAppImage.src,
                imageAlt: "LLMs TDM Application",
                techStack: ["Next.js", "TypeScript", "Shadcn/ui"],
                repoUrl: "https://github.com/abdulrhmangoni/LLMs-TDM-App",
            }
        ]
    },
    {
        name: "AM Store E-commerce Platform",
        description: "A complete e-commerce solution for Japanese Anime & Manga products, featuring a customer-facing store, comprehensive admin panel, and shared component library.",
        components: [
            {
                name: "AM Store Server",
                description: "Backend API handling authentication and business logic",
                image: amStoreServerImage.src,
                imageAlt: "AM Store Server",
                techStack: ["Node.js", "Express", "MongoDB", "Jest", "Docker"],
                repoUrl: "https://github.com/AbdulrhmanGoni/AM-store-server",
            },
            {
                name: "AM Store Client",
                description: "Customer-facing e-commerce website with products browsing and cart management",
                image: amStoreClientImage.src,
                imageAlt: "AM Store Client screenshot",
                techStack: ["Next.js", "TypeScript", "Material-UI", "Redux"],
                repoUrl: "https://github.com/AbdulrhmanGoni/AM-store-client",
            },
            {
                name: "AM Store Admin Panel",
                description: "Admin dashboard for products and users management, orders tracking, and business analytics and statistics.",
                image: amStoreAdminImage.src,
                imageAlt: "AM Store Admin Panel screenshot",
                techStack: ["React", "TypeScript", "Material-UI", "Chart.js", "React Query", "Vite"],
                repoUrl: "https://github.com/AbdulrhmanGoni/AM-store-admin",
            },
            {
                name: "AM Store Library",
                description: "Shared component library containing reusable UI components, custom hooks, and utility functions between the admin panel and the e-commerce website",
                image: amStoreLibraryImage.src,
                imageAlt: "AM Store Library image",
                techStack: ["TypeScript", "React", "Material-UI", "Rollup"],
                repoUrl: "https://github.com/AbdulrhmanGoni/AM-store-library",
            }
        ]
    },
]