"use client";

import { useRouter } from "next/navigation";

export default function SignupPage() {
    const router = useRouter();

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        router.push("/confirmation");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f1724] via-[#0b1220] to-[#1e1e2f] p-4">
            <div className="relative w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 text-white">
                <h1 className="text-4xl font-extrabold text-center mb-2 tracking-tight">
                    Create Account
                </h1>
                <p className="text-center text-gray-300 mb-8">
                    Join us today and start your journey!
                </p>

                <form onSubmit={handleSignup} className="flex flex-col gap-5">
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="text-sm text-gray-300 block mb-2">First Name</label>
                            <input
                                type="text"
                                placeholder="First Name"
                                className="w-full p-4 rounded-xl bg-white/10 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
                                required
                            />
                        </div>
                        <div className="flex-1">
                            <label className="text-sm text-gray-300 block mb-2">Last Name</label>
                            <input
                                type="text"
                                placeholder="Last Name"
                                className="w-full p-4 rounded-xl bg-white/10 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm text-gray-300 block mb-2">Email</label>
                        <input
                            type="email"
                            placeholder="abc@example.com"
                            className="w-full p-4 rounded-xl bg-white/10 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
                            required
                        />
                    </div>

                    <div>
                        <label className="text-sm text-gray-300 block mb-2">Password</label>
                        <input
                            type="password"
                            placeholder="Create Strong Password"
                            className="w-full p-4 rounded-xl bg-white/10 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
                            required
                        />
                    </div>

                    <div>
                        <label className="text-sm text-gray-300 block mb-2">Confirm Password</label>
                        <input
                            type="password"
                            placeholder="Confirm your Password"
                            className="w-full p-4 rounded-xl bg-white/10 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-4 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-blue-500 hover:to-cyan-400 font-semibold py-3 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 text-lg"
                    >
                        Create Account
                    </button>
                </form>

                <p className="text-center text-gray-300 mt-6 text-sm">
                    Already have an account?{" "}
                    <a href="/login" className="text-cyan-400 hover:text-white font-medium transition">
                        Login
                    </a>
                </p>

                {/* Decorative Blur Circles */}
                {/* <div className="absolute -top-16 -left-16 w-40 h-40 bg-gradient-to-br from-cyan-400 to-blue-500 opacity-20 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-gradient-to-tr from-pink-500 to-purple-500 opacity-20 rounded-full blur-3xl"></div> */}
            </div>
        </div>
    );
}
