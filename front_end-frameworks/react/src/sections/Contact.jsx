import { FolderCode, Users, Sparkles, User, AtSign, Mail } from "lucide-react";
import { useState } from "react";



function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [sending, setSending] = useState(false);

    const [feedback, setFeedback] = useState("Please fill all required fields.");

    const isNameValid = formData.name.length >= 2;

    const isEmailValid = formData.email.includes("@") && formData.email.includes(".");

    const isMessageValid = formData.message.length >= 10;

    const isFormValid = isNameValid && isEmailValid && isMessageValid;

    async function handleSubmit(e) {
        e.preventDefault();

        if (!isFormValid || sending) return;

        setSending(true);
        setFeedback("Sending message...");

        await new Promise(resolve => setTimeout(resolve, 1500));

        setFormData({
            name: "",
            email: "",
            message: ""
        });

        setSending(false);
        setFeedback("Your message has been sent successfully.");

        setTimeout(() => {
            setFeedback("Please fill all required fields.");
        }, 3000);
    }

    return (
        <section id="contact-section" className="text-center pt-36 pb-24">
            <span className="inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm px-4 py-2 mb-6">✦ Start your AI journey ✦</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-none">Ready to Explore<span className="text-violet-300 block">Agentic AI?</span></h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-12">
                <a href="#" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-semibold rounded-md bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40">
                    Enroll at Holberton School →
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-semibold rounded-md border border-slate-800 bg-black hover:bg-slate-900">
                    Need more information?
                </a>
            </div>

            <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-8 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                    <FolderCode className="w-4 h-4 text-violet-500" />
                    <span className="text-sm md:text-base text-slate-300 block">Project-based learning</span>
                </div>
                <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-violet-500" />
                    <span className="text-sm md:text-base text-slate-300 block">Peer learning environment</span>
                </div>
                <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-violet-500" />
                    <span className="text-sm md:text-base text-slate-300 block">AI-powered workflows</span>
                </div>
            </div>
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mt-12 border border-slate-800 rounded-2xl bg-black p-8 text-left flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="flex items-center gap-2 text-sm">
                        <User className="w-4 h-4 text-violet-500" />
                        Full name
                    </label>

                    <input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        autoComplete="off"
                        placeholder="Your full name..."
                        className={`w-full bg-black border border-slate-800 rounded-md p-3 focus:outline-none ${isNameValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="flex items-center gap-2 text-sm">
                        <AtSign className="w-4 h-4 text-violet-500" />
                        Email address
                    </label>

                    <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        autoComplete="off"
                        placeholder="Your@example.com"
                        className={`w-full bg-black border border-slate-800 rounded-md p-3 focus:outline-none ${isEmailValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-violet-500" />
                        Message
                    </label>

                    <textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        autoComplete="off"
                        placeholder="Tell us about your project or learning goals!"
                        rows={4}
                        className={`w-full bg-black border border-slate-800 rounded-md p-3 focus:outline-none ${isMessageValid ? "focus:border-violet-500" : "focus:border-red-500"}`}
                    />
                </div>
                <button
                    type="submit"
                    disabled={!isFormValid || sending}
                    className="w-full px-4 py-3 font-semibold rounded-md bg-violet-500 hover:bg-violet-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {sending ? "Sending..." : "Send message"}
                </button>
                <p className="text-center text-sm text-slate-400" aria-live="polite">
                    {feedback}
                </p>
            </form>

        </section>
    )
}

export default Contact