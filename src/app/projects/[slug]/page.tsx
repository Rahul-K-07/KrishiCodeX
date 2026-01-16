import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProjectBySlug } from "@/lib/project-data";
import ReactMarkdown from 'react-markdown';

interface ProjectDetailPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const Icon = project.icon;

    return (
        <div className="min-h-screen bg-white dark:bg-zinc-950 py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <Link href="/#projects">
                    <Button variant="ghost" className="mb-8 hover:bg-zinc-100 dark:hover:bg-zinc-900">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Projects
                    </Button>
                </Link>

                <div className="mb-12">
                    <div className="w-16 h-16 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-6">
                        <Icon className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-6">
                        {project.title}
                    </h1>

                    <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed border-l-4 border-emerald-500 pl-6 my-8">
                        {project.description}
                    </p>
                </div>

                <article className="prose prose-zinc dark:prose-invert max-w-none">
                    <div className="bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl p-8 md:p-12 border border-zinc-200 dark:border-zinc-800">
                        <ReactMarkdown
                            components={{
                                h3: ({ node, ...props }) => <h3 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-white" {...props} />,
                                p: ({ node, ...props }) => <p className="text-lg leading-loose text-zinc-700 dark:text-zinc-300 mb-6 font-serif text-justify" {...props} />
                            }}
                        >
                            {project.fullAbstract}
                        </ReactMarkdown>
                    </div>
                </article>
            </div>
        </div>
    );
}

export async function generateStaticParams() {
    const { projects } = await import("@/lib/project-data");

    return projects.map((project) => ({
        slug: project.slug,
    }));
}
