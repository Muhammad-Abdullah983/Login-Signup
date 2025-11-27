"use client";

import Link from "next/dist/client/link";

export default function ConfirmEmailPage() {
    return (
        <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#0f1724] via-[#0b1220] to-[#0b1220] p-4">
            <div className="relative w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 text-white text-center">
                <h1 className="text-4xl font-extrabold mb-3 tracking-tight">Check Your Email</h1>
                <p className="text-gray-300 text-sm mb-8">
                    We’ve sent a confirmation link to your email address.<br />
                    Please check your inbox and click the link to verify your account.
                </p>

                <button
                    type="button"
                    className="w-full mt-4 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-blue-500 hover:to-cyan-400 font-semibold py-3 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                    Resend Confirmation Link
                </button>

                <p className="text-gray-400 text-sm mt-6">
                    Didn’t receive the email? Check your spam folder.
                </p>

                <p className="text-gray-300 text-sm mt-4">
                    <Link href="/" className="text-cyan-400 hover:text-white font-medium transition">
                        Back to Login
                    </Link>
                </p>

                {/* Decorative Blur Circles
                <div className="absolute -top-16 -left-16 w-40 h-40 bg-gradient-to-br from-cyan-400 to-blue-500 opacity-20 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-gradient-to-tr from-pink-500 to-purple-500 opacity-20 rounded-full blur-3xl"></div> */}
            </div>
        </div>
    );
}
