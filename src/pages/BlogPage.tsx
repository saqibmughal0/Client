
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBlogs, BlogPost } from "@/lib/blog-service";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";

const BlogPage = () => {
    const [blogs, setBlogs] = useState<BlogPost[]>([]);

    useEffect(() => {
        setBlogs(getBlogs().filter(b => b.published));
    }, []);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <span className="text-primary font-body text-sm font-semibold uppercase tracking-widest">Our Journal</span>
                        <h1 className="mt-3 text-4xl lg:text-5xl font-display font-bold text-foreground">Insights & <span className="gradient-brand-text">Mental Wellness</span></h1>
                        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto font-body">
                            Expert advice, personal stories, and professional guidance on your journey to mental well-being.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogs.length === 0 ? (
                            <div className="col-span-full py-20 text-center text-muted-foreground">
                                Stay tuned! We'll be posting our first blog very soon.
                            </div>
                        ) : (
                            blogs.map((blog, index) => (
                                <motion.div
                                    key={blog.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Link
                                        to={`/blog/${blog.slug}`}
                                        className="group block bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                    >
                                        <div className="h-56 overflow-hidden">
                                            <img
                                                src={blog.image}
                                                alt={blog.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="p-6">
                                            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                                                <span className="flex items-center gap-1"><Calendar size={14} /> {blog.date}</span>
                                                <span className="flex items-center gap-1"><User size={14} /> {blog.author}</span>
                                            </div>
                                            <h3 className="text-xl font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                                {blog.title}
                                            </h3>
                                            <p className="text-muted-foreground text-sm line-clamp-3 mb-6">
                                                {blog.excerpt}
                                            </p>
                                            <span className="text-primary font-semibold text-sm flex items-center gap-2">
                                                Read More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                            </span>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default BlogPage;
