import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, Shield, BarChart3, PieChart as PieChartIcon, Globe, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

const Landing = () => {
    const navigate = useNavigate();

    const features = [
        {
            icon: <BarChart3 className="text-primary-400" size={32} />,
            title: "Advanced Analytics",
            desc: "Visualize your spending patterns with interactive monthly bar charts."
        },
        {
            icon: <PieChartIcon className="text-emerald-400" size={32} />,
            title: "Category Breakdown",
            desc: "See exactly where your money goes with detailed category distributions."
        },
        {
            icon: <Globe className="text-rose-400" size={32} />,
            title: "Multi-Currency",
            desc: "Real-time conversion to USD and EUR using live exchange rates."
        }
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-600/20 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full"></div>
            </div>

            {/* Navbar */}
            <nav className="relative z-50 flex justify-between items-center px-6 md:px-12 py-6">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                        <Wallet size={24} />
                    </div>
                    <span className="text-2xl font-bold tracking-tight">Expenso</span>
                </div>
                <div className="flex gap-4">
                    <Link to="/login" className="px-6 py-2 rounded-lg font-semibold hover:bg-white/5 transition-colors">Login</Link>
                    <Link to="/register" className="px-6 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg font-semibold shadow-lg shadow-primary-600/20 transition-all">Get Started</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-20">
                <div className="text-center md:text-left grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
                            <Zap size={14} />
                            <span>Voted #1 Financial Tool for Freelancers</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
                            Master Your <br />
                            <span className="gradient-text">Money Flow</span>
                        </h1>
                        <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed">
                            A premium, all-in-one financial tracker designed to give you absolute clarity over your income and expenses with live API integrations.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <button 
                                onClick={() => navigate('/register')}
                                className="px-8 py-4 bg-primary-600 hover:bg-primary-500 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-xl shadow-primary-600/30"
                            >
                                Start tracking for free
                                <ArrowRight size={20} />
                            </button>
                            <div className="flex items-center gap-4 px-6 text-gray-400">
                                <Shield size={20} className="text-emerald-500" />
                                <span className="text-sm">Secure & Encrypted</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="hidden lg:block relative"
                    >
                        <div className="glass-card p-4 rounded-3xl border-slate-700/50 relative z-20 overflow-hidden">
                            <div className="h-[400px] w-full bg-slate-900 rounded-2xl flex items-center justify-center border border-slate-700/30">
                                <div className="text-center">
                                    <div className="flex justify-center mb-6">
                                        <div className="relative">
                                            <TrendingUp size={120} className="text-primary-500/20" />
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-16 h-16 bg-primary-600 rounded-full animate-pulse"></div>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="font-mono text-primary-400">Real-time Dashboard Preview</p>
                                </div>
                            </div>
                        </div>
                        {/* Decorative cards */}
                        <div className="absolute top-[-20px] right-[-20px] glass-card p-6 rounded-2xl border-emerald-500/30 z-30 animate-bounce-slow">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center">
                                    <TrendingUp size={18} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400">Monthly Balance</p>
                                    <p className="font-bold">+ ₹45,200</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Features Section */}
                <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className="glass-card p-8 rounded-2xl hover:bg-white/10 transition-all group"
                        >
                            <div className="mb-6 transform group-hover:scale-110 transition-transform">
                                {f.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Trust/Social Proof */}
                <div className="mt-32 pt-20 border-t border-slate-800 flex flex-col items-center">
                    <p className="text-gray-500 uppercase tracking-widest text-sm mb-12">Trusted Security Features</p>
                    <div className="flex flex-wrap justify-center gap-12 grayscale opacity-50">
                        <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" /> <span>JWT Auth</span></div>
                        <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" /> <span>Bcrypt Hashing</span></div>
                        <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" /> <span>Protected APIs</span></div>
                        <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" /> <span>No Trace Logs</span></div>
                    </div>
                </div>
            </main>

            <footer className="relative z-10 py-12 px-6 text-center text-gray-500 text-sm">
                <p>© 2026 Expenso Financial Systems. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Landing;
