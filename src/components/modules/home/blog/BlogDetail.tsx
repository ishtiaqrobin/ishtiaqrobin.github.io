import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Clock, Eye, Calendar, User, ArrowLeft, ArrowRight, Home } from "lucide-react";
import { RiArrowRightSLine } from "react-icons/ri";
import type { IBlog, IBlogComment, ITocItem } from "@/types/blog.type";
import BlogActions from "./BlogActions";
import CommentSection from "./CommentSection";
import BlogCard from "./BlogCard";
import BlogOnThisPageMenu from "./BlogOnThisPageMenu";

interface BlogDetailProps {
    blog: IBlog;
    html: string;
    toc: ITocItem[];
    comments: IBlogComment[];
    related: IBlog[];
    previous: { slug: string; title: string } | null;
    next: { slug: string; title: string } | null;
}

function formatDate(value: string | null): string {
    if (!value) return "";
    return new Date(value).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

export default function BlogDetail({
    blog,
    html,
    toc,
    comments,
    related,
    previous,
    next,
}: BlogDetailProps) {
    return (
        <article className="mx-auto w-full max-w-6xl px-4 sm:px-6 pt-24 pb-16">
            {/* BREADCRUMBS */}
            <nav className="mt-1 mb-4 flex items-center gap-1 text-sm leading-5 text-text-primary font-normal">
                <Link href="/">
                    <Home className="w-4 h-4" />
                </Link>
                <RiArrowRightSLine className="w-5 h-5" />
                <Link href="/blogs">Blogs</Link>
                <RiArrowRightSLine className="w-5 h-5" />
                <span>{blog.title}</span>
            </nav>

            {/* Header */}
            <header className="">
                {blog.tags?.length > 0 && (
                    <div className="mb-4 flex flex-wrap gap-1.5">
                        {blog.tags.map((t) => (
                            <Badge key={t.id} variant="secondary" className="text-xs">
                                {t.name}
                            </Badge>
                        ))}
                    </div>
                )}

                <h1 className="text-4xl text-secondary font-clash font-semibold tracking-tight">
                    {blog.title}
                </h1>

                {blog.excerpt && (
                    <p className="mt-4 text-lg text-muted-foreground">{blog.excerpt}</p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                        <User className="h-4 w-4" />
                        {blog.authorName || "Ishtiaq Robin"}
                    </span>
                    {blog.publishedAt && (
                        <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" />
                            {formatDate(blog.publishedAt)}
                        </span>
                    )}
                    {blog.readingTime && (
                        <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-4 w-4" />
                            {blog.readingTime} min read
                        </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                        <Eye className="h-4 w-4" />
                        {blog.viewCount} views
                    </span>
                </div>
            </header>

            {/* Cover */}
            {blog.thumbnail && (
                <div className="relative mx-auto mt-8 aspect-video w-full max-w-6xl overflow-hidden rounded-2xl border bg-muted">
                    <Image
                        src={blog.thumbnail}
                        alt={blog.coverImageAlt || blog.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 896px"
                        className="object-cover"
                        unoptimized
                    />
                </div>
            )}

            {/* Actions */}
            <div className="mt-8">
                <BlogActions
                    blogId={blog.id}
                    slug={blog.slug}
                    title={blog.title}
                    initialLikes={blog.likeCount}
                />
            </div>

            {/* Body + TOC */}
            <div className="mx-auto mt-10 flex max-w-6xl gap-10">
                {/* Article */}
                <div className="min-w-0 flex-1">
                    <div
                        className="prose prose-neutral dark:prose-invert max-w-none prose-headings:scroll-mt-24 prose-headings:font-medium prose-headings:tracking-tight prose-headings:text-secondary prose-a:text-primary prose-a:underline-offset-2 prose-img:rounded-xl prose-pre:rounded-xl [&_h1]:font-[family-name:var(--font-clash-display)] [&_h2]:font-[family-name:var(--font-clash-display)] [&_h3]:font-[family-name:var(--font-clash-display)] [&_h4]:font-[family-name:var(--font-clash-display)]"
                        dangerouslySetInnerHTML={{ __html: html }}
                    />

                    {/* Prev / Next */}
                    {(previous || next) && (
                        <nav className="mt-14 grid gap-4 border-t pt-8 sm:grid-cols-2">
                            {previous ? (
                                <Link
                                    href={`/blogs/${previous.slug}`}
                                    className="group rounded-xl border p-4 transition-colors hover:border-primary/40 hover:bg-muted/40"
                                >
                                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                        <ArrowLeft className="h-3 w-3" />
                                        Previous
                                    </span>
                                    <p className="mt-1 line-clamp-2 font-medium group-hover:text-primary">
                                        {previous.title}
                                    </p>
                                </Link>
                            ) : (
                                <div />
                            )}

                            {next && (
                                <Link
                                    href={`/blogs/${next.slug}`}
                                    className="group rounded-xl border p-4 text-right transition-colors hover:border-primary/40 hover:bg-muted/40 sm:col-start-2"
                                >
                                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                        Next
                                        <ArrowRight className="h-3 w-3" />
                                    </span>
                                    <p className="mt-1 line-clamp-2 font-medium group-hover:text-primary">
                                        {next.title}
                                    </p>
                                </Link>
                            )}
                        </nav>
                    )}

                    {/* Comments */}
                    <CommentSection blogId={blog.id} initialComments={comments} />
                </div>

                {/* TOC sidebar */}
                {toc.length > 1 && (
                    <aside className="hidden w-56 shrink-0 lg:block">
                        <div className="sticky top-24">
                            <BlogOnThisPageMenu toc={toc} />
                        </div>
                    </aside>
                )}
            </div>

            {/* Related */}
            {related.length > 0 && (
                <section className="mt-20 border-t pt-10">
                    <h2 className="mb-6 text-2xl font-bold">Related posts</h2>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {related.map((r) => (
                            <BlogCard key={r.id} blog={r} />
                        ))}
                    </div>
                </section>
            )}
        </article>
    );
}
