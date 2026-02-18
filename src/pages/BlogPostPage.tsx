
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getBlogBySlug, BlogPost } from "@/lib/blog-service";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft, Share2 } from "lucide-react";

const BlogPostPage = () => {
    const { slug } = useParams();
    const [blog, setBlog] = useState<BlogPost | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (slug) {
            const found = getBlogBySlug(slug);
            if (found) {
                setBlog(found);
            } else {
                navigate("/blog");
            }
        }
    }, [slug, navigate]);

    if (!blog) return null;

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-32 pb-20">
                <article className="max-w-4xl mx-auto px-4 sm:px-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-8"
                    >
                        <Link to="/blog" className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all font-semibold">
                            <ArrowLeft size={18} /> Back to Blog
                        </Link>
                    </motion.div>

                    {blog.image && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="rounded-3xl overflow-hidden shadow-2xl mb-12 aspect-video"
                        >
                            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                        </motion.div>
                    )}

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                            <span className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full">
                                <Calendar size={16} /> {blog.date}
                            </span>
                            <span className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full">
                                <User size={16} /> {blog.author}
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-10 leading-tight">
                            {blog.title}
                        </h1>

                        <div className="prose prose-lg max-w-none font-body text-muted-foreground leading-relaxed whitespace-pre-wrap">
                            {blog.content}
                        </div>

                        <div className="mt-16 pt-10 border-t border-border flex flex-wrap justify-between items-center gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-full gradient-brand p-0.5">
                                    <div className="w-full h-full rounded-full bg-card flex items-center justify-center font-display font-bold text-primary">TS</div>
                                </div>
                                <div>
                                    <p className="font-bold text-foreground">{blog.author}</p>
                                    <p className="text-sm text-muted-foreground">Clinical Psychologist</p>
                                </div>
                            </div>
                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText(window.location.href);
                                    alert("Link copied to clipboard!");
                                }}
                                className="flex items-center gap-2 text-primary font-bold hover:scale-105 transition-transform"
                            >
                                <Share2 size={20} /> Share this post
                            </button>
                        </div>
                    </motion.div>
                </article>
            </main>
            <Footer />
        </div>
    );
};

export default BlogPostPage;
