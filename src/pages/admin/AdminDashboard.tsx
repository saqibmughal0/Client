
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { isAuthenticated, logout } from "@/lib/auth-service";
import { getBlogs, deleteBlog, BlogPost } from "@/lib/blog-service";
import { Plus, LogOut, Edit2, Trash2, Eye } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const AdminDashboard = () => {
    const [blogs, setBlogs] = useState<BlogPost[]>([]);
    const navigate = useNavigate();
    const { toast } = useToast();

    useEffect(() => {
        if (!isAuthenticated()) {
            navigate("/admin/login");
            return;
        }
        setBlogs(getBlogs());
    }, [navigate]);

    const handleLogout = () => {
        logout();
        navigate("/admin/login");
    };

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this blog?")) {
            deleteBlog(id);
            setBlogs(getBlogs());
            toast({ title: "Blog Deleted", description: "The post was removed successfully" });
        }
    };

    return (
        <div className="min-h-screen bg-section-alt">
            <nav className="bg-card border-b border-border p-4 sticky top-0 z-20">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-display font-bold text-primary">TES Admin Panel</h1>
                    <button onClick={handleLogout} className="flex items-center gap-2 text-muted-foreground hover:text-destructive">
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto p-4 sm:p-8">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-display font-bold">Manage Blogs</h2>
                    <Link to="/admin/blog/new" className="gradient-brand text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg">
                        <Plus size={20} /> Create New Blog
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {blogs.length === 0 ? (
                        <div className="col-span-full py-20 text-center bg-card rounded-2xl border-2 border-dashed border-border text-muted-foreground">
                            No blogs found. Start by creating your first post.
                        </div>
                    ) : (
                        blogs.map((blog) => (
                            <div key={blog.id} className="bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col h-full">
                                {blog.image && (
                                    <img src={blog.image} alt={blog.title} className="w-full h-40 object-cover rounded-xl mb-4" />
                                )}
                                <h3 className="text-xl font-display font-bold mb-2 line-clamp-2">{blog.title}</h3>
                                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{blog.excerpt}</p>
                                <div className="mt-auto pt-4 border-t border-border flex justify-between items-center">
                                    <span className={`text-xs px-2 py-1 rounded-full ${blog.published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                        {blog.published ? 'Published' : 'Draft'}
                                    </span>
                                    <div className="flex gap-2">
                                        <Link to={`/blog/${blog.slug}`} className="p-2 hover:bg-muted rounded-lg" title="View">
                                            <Eye size={18} />
                                        </Link>
                                        <Link to={`/admin/blog/edit/${blog.id}`} className="p-2 hover:bg-muted rounded-lg text-primary" title="Edit">
                                            <Edit2 size={18} />
                                        </Link>
                                        <button onClick={() => handleDelete(blog.id)} className="p-2 hover:bg-muted rounded-lg text-destructive" title="Delete">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
