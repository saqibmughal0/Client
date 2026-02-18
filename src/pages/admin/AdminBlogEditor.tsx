
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { isAuthenticated } from "@/lib/auth-service";
import { getBlogs, saveBlog, BlogPost } from "@/lib/blog-service";
import { ChevronLeft, Save } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const AdminBlogEditor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [formData, setFormData] = useState<Partial<BlogPost>>({
        title: "",
        slug: "",
        content: "",
        excerpt: "",
        author: "Dr. Tamar E. Shtrambrand",
        image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80&w=1000",
        published: true,
    });

    useEffect(() => {
        if (!isAuthenticated()) {
            navigate("/admin/login");
            return;
        }
        if (id) {
            const blogs = getBlogs();
            const existing = blogs.find((b) => b.id === id);
            if (existing) setFormData(existing);
        }
    }, [id, navigate]);

    const generateSlug = (title: string) => {
        return title.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");
    };

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const title = e.target.value;
        setFormData({ ...formData, title, slug: generateSlug(title) });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const blog: BlogPost = {
            id: id || Date.now().toString(),
            title: formData.title || "",
            slug: formData.slug || generateSlug(formData.title || ""),
            content: formData.content || "",
            excerpt: formData.excerpt || "",
            author: formData.author || "Dr. Tamar E. Shtrambrand",
            date: formData.date || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            image: formData.image || "",
            published: formData.published ?? true,
        };

        saveBlog(blog);
        toast({ title: "Blog Saved", description: "The post was updated successfully" });
        navigate("/admin/dashboard");
    };

    return (
        <div className="min-h-screen bg-section-alt">
            <nav className="bg-card border-b border-border p-4 sticky top-0 z-20">
                <div className="max-w-5xl mx-auto flex items-center gap-4">
                    <Link to="/admin/dashboard" className="p-2 hover:bg-muted rounded-lg">
                        <ChevronLeft />
                    </Link>
                    <h1 className="text-xl font-display font-bold">{id ? "Edit Blog Post" : "Create New Post"}</h1>
                </div>
            </nav>

            <main className="max-w-5xl mx-auto p-4 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-card p-6 sm:p-8 rounded-2xl border border-border shadow-sm space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Title</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={handleTitleChange}
                                    className="w-full p-3 rounded-lg border border-input bg-background"
                                    placeholder="Enter blog title..."
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Slug (URL)</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.slug}
                                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                    className="w-full p-3 rounded-lg border border-input bg-background"
                                    placeholder="slug-url-here"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Header Image URL</label>
                            <input
                                type="text"
                                value={formData.image}
                                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                className="w-full p-3 rounded-lg border border-input bg-background"
                                placeholder="https://images.unsplash.com/..."
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Excerpt (Short Summary)</label>
                            <textarea
                                required
                                value={formData.excerpt}
                                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                className="w-full p-3 rounded-lg border border-input bg-background h-24 resize-none"
                                placeholder="Brief summary used for listing cards..."
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Content (Text/Markdown)</label>
                            <textarea
                                required
                                value={formData.content}
                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                className="w-full p-3 rounded-lg border border-input bg-background h-96 resize-none"
                                placeholder="Write your full blog content here..."
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="published"
                                checked={formData.published}
                                onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                                className="w-5 h-5 accent-primary"
                            />
                            <label htmlFor="published" className="text-sm font-medium select-none cursor-pointer">Published</label>
                        </div>
                    </div>

                    <button type="submit" className="w-full gradient-brand text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg">
                        <Save size={20} /> Save Post
                    </button>
                </form>
            </main>
        </div>
    );
};

export default AdminBlogEditor;
