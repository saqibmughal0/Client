import React, { useState } from 'react';
import { useToast } from "@/components/ui/use-toast";

const EmailForm = () => {
    // 1. Manage form data with useState
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const { toast } = useToast();

    // 4. and 5. Handle the submission logic
    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault(); // Prevents the default page refresh

        // Email Integration
        const recipientEmail = "kaleem4678saif@gmail.com";
        const subject = encodeURIComponent("New Inquiry");
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        const mailtoUrl = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

        toast({
            title: "Opening Email",
            description: "Redirecting you to send your message via email...",
        });

        setTimeout(() => {
            window.location.href = mailtoUrl;
            // Optionally, clear the form fields after submission
            setName('');
            setEmail('');
            setMessage('');
        }, 1000);
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-card border border-border rounded-xl shadow-lg">
            <h3 className="text-xl font-display font-bold mb-4 text-foreground text-center">Contact via Email</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary outline-none transition-all"
                        required
                        placeholder="Your Name"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary outline-none transition-all"
                        required
                        placeholder="Email Address"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Message</label>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                        rows={4}
                        required
                        placeholder="How can we help?"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full gradient-brand text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-all shadow-md active:scale-95"
                >
                    Send Email
                </button>
            </form>
        </div>
    );
};

export default EmailForm;
