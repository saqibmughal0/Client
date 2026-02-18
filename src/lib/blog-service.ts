
export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    author: string;
    date: string;
    image: string;
    published: boolean;
}

const STORAGE_KEY = "tes_blogs";

export const getBlogs = (): BlogPost[] => {
    if (typeof window === "undefined") return [];
    const blogs = localStorage.getItem(STORAGE_KEY);
    return blogs ? JSON.parse(blogs) : [];
};

export const saveBlog = (blog: BlogPost) => {
    const blogs = getBlogs();
    const index = blogs.findIndex((b) => b.id === blog.id);
    if (index >= 0) {
        blogs[index] = blog;
    } else {
        blogs.push(blog);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
};

export const deleteBlog = (id: string) => {
    const blogs = getBlogs();
    const filtered = blogs.filter((b) => b.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const getBlogBySlug = (slug: string): BlogPost | undefined => {
    return getBlogs().find((b) => b.slug === slug);
};
