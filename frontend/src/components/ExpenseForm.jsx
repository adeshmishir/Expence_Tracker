import { useState } from 'react';
import { addTransaction } from '../utils/api';
import toast from 'react-hot-toast';
import { PlusCircle } from 'lucide-react';

const ExpenseForm = ({ onTransactionAdded }) => {
    const [formData, setFormData] = useState({
        amount: '',
        type: 'expense',
        category: '',
        date: new Date().toISOString().split('T')[0],
        note: ''
    });

    const categories = {
        income: ['Salary', 'Freelance', 'Investment', 'Gift', 'Other'],
        expense: ['Food', 'Rent', 'Transport', 'Shopping', 'Entertainment', 'Health', 'Other']
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await addTransaction(formData);
            toast.success('Transaction added!');
            setFormData({
                amount: '',
                type: 'expense',
                category: '',
                date: new Date().toISOString().split('T')[0],
                note: ''
            });
            onTransactionAdded();
        } catch (error) {
            toast.error('Failed to add transaction');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Amount (₹)</label>
                    <input
                        type="number"
                        required
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary-500 transition-all font-mono text-lg"
                        placeholder="0.00"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Type</label>
                    <div className="flex gap-2">
                        {['income', 'expense'].map((t) => (
                            <button
                                key={t}
                                type="button"
                                onClick={() => setFormData({ ...formData, type: t, category: '' })}
                                className={`flex-1 py-2 rounded-lg font-semibold capitalize transition-all ${
                                    formData.type === t 
                                    ? (t === 'income' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white') 
                                    : 'bg-slate-800 text-gray-400 border border-slate-700'
                                }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Date</label>
                    <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                    />
                </div>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
                    <select
                        required
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                    >
                        <option value="">Select Category</option>
                        {categories[formData.type].map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Note (Optional)</label>
                    <textarea
                        value={formData.note}
                        onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary-500 transition-all h-[116px] resize-none"
                        placeholder="What was this for?"
                    ></textarea>
                </div>
            </div>

            <button
                type="submit"
                className="md:col-span-2 mt-4 bg-primary-600 hover:bg-primary-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-600/30"
            >
                <PlusCircle size={20} />
                Add Transaction
            </button>
        </form>
    );
};

export default ExpenseForm;
