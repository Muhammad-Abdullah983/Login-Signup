export default function LoginPage() {
    return (
        <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#0f1724] via-[#0b1220] to-[#0b1220] p-4">
            <div className="relative w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 text-white">
                <h1 className="text-4xl font-extrabold text-center mb-2 tracking-tight">
                    Welcome Back
                </h1>
                <p className="text-center text-gray-300 mb-8">
                    Login to your account
                </p>

                <form className="flex flex-col gap-5">
                    <div>
                        <label className="text-sm text-gray-300 block mb-2">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full p-4 rounded-xl bg-white/10 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-gray-300 block mb-2">Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            className="w-full p-4 rounded-xl bg-white/10 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
                        />
                    </div>

                    <button
                        type="button"
                        className="mt-4 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-blue-500 hover:to-cyan-400 font-semibold py-3 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 text-lg"
                    >
                        Login
                    </button>
                </form>

                <p className="text-center text-gray-300 mt-6 text-sm">
                    Don’t have an account?{" "}
                    <a href="/signup" className="text-cyan-400 hover:text-white font-medium transition">
                        Sign up
                    </a>
                </p>

                {/* Decorative Blur Circles */}
                {/* <div className="absolute -top-16 -left-16 w-40 h-40 bg-gradient-to-br from-cyan-400 to-blue-500 opacity-20 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-gradient-to-tr from-pink-500 to-purple-500 opacity-20 rounded-full blur-3xl"></div> */}
            </div>
        </div>
    );
}
