import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getTransactions, getExchangeRates } from '../utils/api';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import Charts from '../components/Charts';
import { LogOut, Wallet, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { logout, user } = useAuth();
    const [transactions, setTransactions] = useState([]);
    const [rates, setRates] = useState({ USD: 0.012, EUR: 0.011 });
    const [loading, setLoading] = useState(true);

    const fetchAllData = async () => {
        try {
            const [transData, ratesData] = await Promise.all([
                getTransactions(),
                getExchangeRates()
            ]);
            setTransactions(transData.data);
            if (ratesData) setRates(ratesData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllData();
    }, []);

    const totals = transactions.reduce((acc, curr) => {
        const amount = Number(curr.amount) || 0;
        if (curr.type === 'income') acc.income += amount;
        else acc.expense += amount;
        return acc;
    }, { income: 0, expense: 0 });

    const balance = totals.income - totals.expense;

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950">
             <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xl font-bold gradient-text animate-pulse">Expenso Core Loading...</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-950 text-white pb-20 relative overflow-hidden">
             {/* Dynamic Background Blobs */}
             <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-600/10 blur-[120px] rounded-full animate-blob"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/5 blur-[120px] rounded-full animate-blob animation-delay-2000"></div>
            </div>

            {/* Header */}
            <header className="glass py-4 px-6 md:px-12 flex justify-between items-center sticky top-0 z-50 border-b border-white/5">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                        <Wallet size={24} />
                    </div>
                    <span className="text-xl font-bold gradient-text">Expenso</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="hidden md:block text-gray-300">Welcome, {user.username}</span>
                    <button 
                        onClick={logout}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors text-red-400"
                        title="Logout"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 md:px-12 mt-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <motion.div 
                        whileHover={{ y: -5 }}
                        className="glass-card p-6 rounded-2xl relative overflow-hidden"
                    >
                        <div className="absolute right-[-10px] top-[-10px] opacity-10">
                            <TrendingUp size={100} />
                        </div>
                        <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider font-semibold">Total Balance</p>
                        <h2 className="text-4xl font-bold">₹{balance.toLocaleString()}</h2>
                        <div className="mt-4 flex gap-2 text-xs">
                            <span className="text-primary-400">USD: ${(balance * (rates.USD || 0.012)).toFixed(2)}</span>
                            <span className="text-primary-400">EUR: €{(balance * (rates.EUR || 0.011)).toFixed(2)}</span>
                        </div>
                    </motion.div>

                    <motion.div 
                        whileHover={{ y: -5 }}
                        className="glass-card p-6 rounded-2xl border-l-4 border-emerald-500 overflow-hidden"
                    >
                         <div className="absolute right-[-10px] top-[-10px] opacity-10 text-emerald-500">
                            <TrendingUp size={100} />
                        </div>
                        <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider font-semibold">Total Income</p>
                        <h2 className="text-4xl font-bold text-emerald-400">₹{totals.income.toLocaleString()}</h2>
                    </motion.div>

                    <motion.div 
                        whileHover={{ y: -5 }}
                        className="glass-card p-6 rounded-2xl border-l-4 border-rose-500 overflow-hidden"
                    >
                        <div className="absolute right-[-10px] top-[-10px] opacity-10 text-rose-500">
                            <TrendingDown size={100} />
                        </div>
                        <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider font-semibold">Total Expense</p>
                        <h2 className="text-4xl font-bold text-rose-400">₹{totals.expense.toLocaleString()}</h2>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column: Charts & Form */}
                    <div className="lg:col-span-8 space-y-8">
                        <section className="glass-card p-6 rounded-2xl">
                            <h3 className="text-xl font-semibold mb-6">Financial Overview</h3>
                            <Charts transactions={transactions} />
                        </section>
                        
                        <section className="glass-card p-6 rounded-2xl">
                            <h3 className="text-xl font-semibold mb-6">Add New Transaction</h3>
                            <ExpenseForm onTransactionAdded={fetchAllData} />
                        </section>
                    </div>

                    {/* Right Column: Transaction List */}
                    <div className="lg:col-span-4 transition-all">
                        <section className="glass-card p-6 rounded-2xl h-full">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-semibold">Recent History</h3>
                            </div>
                            <ExpenseList 
                                transactions={transactions} 
                                onTransactionUpdated={fetchAllData} 
                                rates={rates}
                            />
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
