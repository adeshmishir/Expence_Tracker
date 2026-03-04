import { Trash2, Edit3, ArrowUpRight, ArrowDownLeft, Wallet, Zap, TrendingUp, PieChart as PieChartIcon, Shield, Globe, BarChart3, Calendar } from 'lucide-react';
import { deleteTransaction } from '../utils/api';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const ExpenseList = ({ transactions, onTransactionUpdated, rates }) => {
    
    const getCategoryIcon = (category, type) => {
        const iconSize = 20;
        const cat = category.toLowerCase();
        
        if (type === 'income') {
            if (cat.includes('salary')) return <Wallet size={iconSize} />;
            if (cat.includes('freelance')) return <Zap size={iconSize} />;
            if (cat.includes('investment')) return <TrendingUp size={iconSize} />;
            return <ArrowUpRight size={iconSize} />;
        }
        
        if (cat.includes('food')) return <PieChartIcon size={iconSize} />;
        if (cat.includes('rent')) return <Shield size={iconSize} />;
        if (cat.includes('transport')) return <Globe size={iconSize} />;
        if (cat.includes('shopping')) return <Wallet size={iconSize} />;
        if (cat.includes('entertainment')) return <Zap size={iconSize} />;
        if (cat.includes('health')) return <Shield size={iconSize} />;
        
        return <ArrowDownLeft size={iconSize} />;
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this?')) return;
        try {
            await deleteTransaction(id);
            toast.success('Transaction deleted');
            onTransactionUpdated();
        } catch (error) {
            toast.error('Failed to delete');
        }
    };

    if (transactions.length === 0) {
        return (
            <div className="text-center py-20 text-gray-500">
                <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center border border-slate-800">
                         <BarChart3 className="opacity-20" size={32} />
                    </div>
                </div>
                <p className="font-semibold">No transactions yet.</p>
                <p className="text-xs mt-1">Your financial history will appear here.</p>
            </div>
        );
    }

    return (
        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence>
                {transactions.map((t) => (
                    <motion.div
                        key={t._id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="glass-card group p-4 rounded-xl border border-white/5 hover:border-primary-500/30 transition-all cursor-default"
                    >
                        <div className="flex justify-between items-center">
                            <div className="flex gap-4 items-center">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${
                                    t.type === 'income' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                                }`}>
                                    {getCategoryIcon(t.category, t.type)}
                                </div>
                                <div className="min-w-0">
                                    <h4 className="font-bold text-gray-100 capitalize truncate">{t.category}</h4>
                                    <div className="flex items-center gap-2 text-[10px] text-gray-500 font-medium">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={10} />
                                            {new Date(t.date).toLocaleDateString()}
                                        </div>
                                        {t.note && <span className="truncate max-w-[100px]">• {t.note}</span>}
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={`font-extrabold text-lg ${
                                    t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                                }`}>
                                    {t.type === 'income' ? '+' : '-'} ₹{t.amount.toLocaleString()}
                                </p>
                                <div className="text-[10px] text-primary-400/60 font-mono mt-0.5">
                                    ${(t.amount * (rates.USD || 0.012)).toFixed(2)}
                                </div>
                                <button 
                                    onClick={() => handleDelete(t._id)}
                                    className="mt-2 text-gray-500 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all p-1"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default ExpenseList;
