import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const Charts = ({ transactions }) => {
    // Pie Chart Data (Category-wise Expenses)
    const expenseDataRaw = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => {
            const category = t.category || 'Uncategorized';
            const amount = Number(t.amount) || 0;
            const existing = acc.find(i => i.name === category);
            if (existing) existing.value += amount;
            else acc.push({ name: category, value: amount });
            return acc;
        }, []);

    // Only show Top categories if too many, group others
    const expenseData = expenseDataRaw.sort((a, b) => b.value - a.value);

    // Bar Chart Data (Monthly Income vs Expense)
    const monthlyDataRaw = transactions.reduce((acc, t) => {
        const date = new Date(t.date);
        const month = date.toLocaleString('default', { month: 'short' });
        const amount = Number(t.amount) || 0;
        
        const existing = acc.find(i => i.month === month);
        if (existing) {
            if (t.type === 'income') existing.income += amount;
            else existing.expense += amount;
        } else {
            acc.push({
                month,
                income: t.type === 'income' ? amount : 0,
                expense: t.type === 'expense' ? amount : 0,
                timestamp: date.getTime()
            });
        }
        return acc;
    }, []);

    const monthlyData = monthlyDataRaw
        .sort((a, b) => a.timestamp - b.timestamp)
        .slice(-6);

    const COLORS = ['#38bdf8', '#f43f5e', '#10b981', '#fbbf24', '#818cf8', '#ec4899', '#94a3b8'];

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="glass p-3 rounded-xl border border-white/10 shadow-xl">
                    <p className="font-bold text-white">{payload[0].name}</p>
                    <p className="text-primary-400 font-mono">₹{payload[0].value.toLocaleString()}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[400px]">
            <div className="h-full w-full flex flex-col items-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-6">Distribution by Category</p>
                {expenseData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={expenseData}
                                innerRadius={70}
                                outerRadius={100}
                                paddingAngle={8}
                                dataKey="value"
                                stroke="none"
                            >
                                {expenseData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-[300px] flex items-center justify-center text-gray-600 italic">
                        No expense data to display
                    </div>
                )}
            </div>

            <div className="h-full w-full flex flex-col items-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-6">Monthly Performance</p>
                {monthlyData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={monthlyData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                            <XAxis 
                                dataKey="month" 
                                axisLine={false} 
                                tickLine={false} 
                                stroke="#64748b" 
                                fontSize={12}
                            />
                            <YAxis 
                                axisLine={false} 
                                tickLine={false} 
                                stroke="#64748b" 
                                fontSize={12}
                                tickFormatter={(val) => `₹${val/1000}k`}
                            />
                            <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} content={<CustomTooltip />} />
                            <Legend verticalAlign="bottom" height={36} />
                            <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} barSize={30} />
                            <Bar dataKey="expense" fill="#f43f5e" radius={[6, 6, 0, 0]} barSize={30} />
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-[300px] flex items-center justify-center text-gray-600 italic">
                        No monthly data to display
                    </div>
                )}
            </div>
        </div>
    );
};

export default Charts;
