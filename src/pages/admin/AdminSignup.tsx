
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "@/lib/auth-service";
import { useToast } from "@/components/ui/use-toast";

const AdminSignup = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        const res = signup(email, password);
        if (res.success) {
            toast({ title: "Account Created", description: "You can now login" });
            navigate("/admin/login");
        } else {
            toast({ variant: "destructive", title: "Signup Failed", description: res.message });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-section-alt px-4">
            <div className="max-w-md w-full bg-card p-8 rounded-xl shadow-lg border border-border">
                <h2 className="text-3xl font-display font-bold text-center mb-6">Admin Signup</h2>
                <form onSubmit={handleSignup} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            required
                            className="w-full p-3 rounded-lg border border-input bg-background"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            required
                            className="w-full p-3 rounded-lg border border-input bg-background"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="w-full gradient-brand text-white py-3 rounded-lg font-bold">
                        Sign Up
                    </button>
                </form>
                <p className="mt-4 text-center text-sm">
                    Already have an account? <Link to="/admin/login" className="text-primary font-bold">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default AdminSignup;
