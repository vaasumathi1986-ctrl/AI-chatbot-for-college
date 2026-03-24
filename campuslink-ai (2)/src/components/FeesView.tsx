import React from 'react';
import { CreditCard, Wallet, Receipt, Clock, CheckCircle2, AlertCircle, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';

interface FeesViewProps {
  isFeesPaid: boolean;
  setIsFeesPaid: (paid: boolean) => void;
}

const FeesView: React.FC<FeesViewProps> = ({ isFeesPaid, setIsFeesPaid }) => {
  const transactions = [
    { id: 'TXN-1001', type: 'Tuition Fee', amount: 45000, date: 'Mar 15, 2026', status: 'paid', method: 'Credit Card' },
    { id: 'TXN-1002', type: 'Library Fee', amount: 2500, date: 'Mar 10, 2026', status: 'paid', method: 'Net Banking' },
    { id: 'TXN-1003', type: 'Examination Fee', amount: 5000, date: 'Mar 05, 2026', status: isFeesPaid ? 'paid' : 'pending', method: isFeesPaid ? 'UPI' : 'N/A' },
    { id: 'TXN-1004', type: 'Hostel Fee', amount: 12000, date: 'Feb 20, 2026', status: 'paid', method: 'UPI' },
  ];

  const summary = [
    { label: 'Total Fees', amount: 64500, icon: Wallet, color: 'bg-indigo-500' },
    { label: 'Paid Amount', amount: isFeesPaid ? 64500 : 59500, icon: CheckCircle2, color: 'bg-emerald-500' },
    { label: 'Pending Balance', amount: isFeesPaid ? 0 : 5000, icon: AlertCircle, color: 'bg-rose-500' },
  ];

  const handlePay = () => {
    if (isFeesPaid) {
      toast.success("All fees are already paid!");
      return;
    }
    toast.success("Redirecting to payment gateway...");
    setTimeout(() => {
      setIsFeesPaid(true);
      toast.success("Payment successful! Fees updated.");
    }, 2000);
  };

  return (
    <div className="p-6 lg:p-10 space-y-10 max-w-7xl mx-auto">
      <header>
        <h1 className="text-3xl font-display font-bold tracking-tight">Financial Overview</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your tuition fees, payments, and billing history.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {summary.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <div className={`w-12 h-12 rounded-2xl ${item.color} text-white flex items-center justify-center shadow-lg shadow-${item.color.split('-')[1]}-500/20`}>
              <item.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{item.label}</p>
              <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">₹{item.amount.toLocaleString()}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-display font-bold flex items-center gap-2">
              <Receipt className="w-5 h-5 accent-text" />
              Recent Transactions
            </h2>
            <button 
              onClick={() => toast.success("Transaction history downloaded!")}
              className="text-sm font-bold text-indigo-500 hover:underline"
            >
              Download All
            </button>
          </div>
          
          <div className="space-y-3">
            {transactions.map((txn, idx) => (
              <motion.div
                key={txn.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="flex items-center justify-between p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-2xl ${txn.status === 'paid' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                    {txn.status === 'paid' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{txn.type}</h4>
                    <p className="text-xs text-slate-500">{txn.date} • {txn.method}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 dark:text-white">₹{txn.amount.toLocaleString()}</p>
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                    txn.status === 'paid' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                  }`}>
                    {txn.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-display font-bold flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-indigo-500" />
            Quick Pay
          </h2>
          <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-6 shadow-xl shadow-slate-900/20 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl" />
            <div className="space-y-1 relative z-10">
              <p className="text-xs text-slate-400 uppercase tracking-widest">Saved Card</p>
              <h4 className="text-lg font-bold tracking-widest">**** **** **** 4242</h4>
            </div>
            <div className="flex justify-between items-end relative z-10">
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest">Expiry</p>
                <p className="font-bold">12/28</p>
              </div>
              <div className="w-12 h-8 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <span className="text-[10px] font-bold">VISA</span>
              </div>
            </div>
          </div>
          
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white">Payment Methods</h4>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => toast.info("Manage saved cards...")}
                className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-all flex flex-col items-center gap-2"
              >
                <CreditCard className="w-5 h-5 text-slate-400" />
                <span className="text-xs font-bold">Cards</span>
              </button>
              <button 
                onClick={() => toast.info("Manage UPI IDs...")}
                className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-all flex flex-col items-center gap-2"
              >
                <Wallet className="w-5 h-5 text-slate-400" />
                <span className="text-xs font-bold">UPI</span>
              </button>
            </div>
            <button 
              onClick={handlePay}
              className={`w-full py-4 rounded-2xl font-bold text-sm transition-all shadow-lg ${
                isFeesPaid 
                  ? 'bg-emerald-500 text-white cursor-default' 
                  : 'accent-bg text-white hover:opacity-90 shadow-indigo-500/20'
              }`}
            >
              {isFeesPaid ? 'All Fees Paid' : 'Pay Pending Balance'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeesView;
