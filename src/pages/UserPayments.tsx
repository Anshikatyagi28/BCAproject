import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  Download,
  Filter,
  Search,
  Calendar,
  DollarSign
} from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';

const UserPayments: React.FC = () => {
  const [activeTab, setActiveTab] = useState('cards');
  const [searchTerm, setSearchTerm] = useState('');
  const { addNotification } = useNotifications();

  const paymentMethods = [
    {
      id: '1',
      type: 'visa',
      last4: '4242',
      expiryMonth: '12',
      expiryYear: '25',
      isDefault: true,
      cardholderName: 'John Doe'
    },
    {
      id: '2',
      type: 'mastercard',
      last4: '8888',
      expiryMonth: '08',
      expiryYear: '26',
      isDefault: false,
      cardholderName: 'John Doe'
    }
  ];

  const transactions = [
    {
      id: 'TXN001',
      date: '2024-01-15',
      description: 'BMW 3 Series Rental',
      amount: 445.00,
      status: 'completed',
      paymentMethod: '**** 4242',
      bookingId: 'BK001234'
    },
    {
      id: 'TXN002',
      date: '2024-01-01',
      description: 'Tesla Model 3 Rental',
      amount: 380.00,
      status: 'completed',
      paymentMethod: '**** 4242',
      bookingId: 'BK001235'
    },
    {
      id: 'TXN003',
      date: '2023-12-20',
      description: 'Toyota Camry Rental',
      amount: 90.00,
      status: 'completed',
      paymentMethod: '**** 8888',
      bookingId: 'BK001236'
    },
    {
      id: 'TXN004',
      date: '2023-12-15',
      description: 'Honda Civic Rental - Refund',
      amount: -105.00,
      status: 'refunded',
      paymentMethod: '**** 4242',
      bookingId: 'BK001238'
    }
  ];

  const tabs = [
    { id: 'cards', label: 'Payment Methods', count: paymentMethods.length },
    { id: 'history', label: 'Transaction History', count: transactions.length },
    { id: 'invoices', label: 'Invoices', count: 8 }
  ];

  const getCardIcon = (type: string) => {
    switch (type) {
      case 'visa':
        return '💳';
      case 'mastercard':
        return '💳';
      case 'amex':
        return '💳';
      default:
        return '💳';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'refunded':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const handleAddCard = () => {
    addNotification({
      type: 'info',
      title: 'Add Payment Method',
      message: 'Payment method form would open here'
    });
  };

  const handleSetDefault = (cardId: string) => {
    addNotification({
      type: 'success',
      title: 'Default Card Updated',
      message: 'Your default payment method has been updated'
    });
  };

  const filteredTransactions = transactions.filter(transaction =>
    transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Payments & Billing
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your payment methods and view transaction history
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-4">
          <button
            onClick={handleAddCard}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Payment Method</span>
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Spent', value: '$2,340', icon: DollarSign, color: 'from-green-500 to-green-600' },
          { label: 'This Month', value: '$445', icon: Calendar, color: 'from-blue-500 to-blue-600' },
          { label: 'Payment Methods', value: paymentMethods.length, icon: CreditCard, color: 'from-purple-500 to-purple-600' }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
          >
            <div className={`bg-gradient-to-r ${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
      >
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                {tab.label}
                <span className="ml-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 py-0.5 px-2 rounded-full text-xs">
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'cards' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {paymentMethods.map((card, index) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-blue-900 rounded-xl p-6 text-white relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -mr-16 -mt-16"></div>
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl">{getCardIcon(card.type)}</span>
                        {card.isDefault && (
                          <span className="bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs font-medium">
                            Default
                          </span>
                        )}
                      </div>
                      <div className="text-lg font-mono mb-4">
                        •••• •••• •••• {card.last4}
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs opacity-75">EXPIRES</div>
                          <div className="font-medium">{card.expiryMonth}/{card.expiryYear}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs opacity-75">CARDHOLDER</div>
                          <div className="font-medium text-sm">{card.cardholderName}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 mt-4">
                        {!card.isDefault && (
                          <button
                            onClick={() => handleSetDefault(card.id)}
                            className="text-xs bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-1 rounded-full transition-colors duration-200"
                          >
                            Set as Default
                          </button>
                        )}
                        <button className="text-xs bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-1 rounded-full transition-colors duration-200">
                          <Edit className="w-3 h-3 inline mr-1" />
                          Edit
                        </button>
                        <button className="text-xs bg-red-500 bg-opacity-50 hover:bg-opacity-70 px-3 py-1 rounded-full transition-colors duration-200">
                          <Trash2 className="w-3 h-3 inline mr-1" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-6">
              {/* Search */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <button className="px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 flex items-center space-x-2">
                  <Filter className="w-5 h-5" />
                  <span>Filter</span>
                </button>
                <button className="px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 flex items-center space-x-2">
                  <Download className="w-5 h-5" />
                  <span>Export</span>
                </button>
              </div>

              {/* Transactions */}
              <div className="space-y-4">
                {filteredTransactions.map((transaction, index) => (
                  <motion.div
                    key={transaction.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                            <DollarSign className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                              {transaction.description}
                            </h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mt-1">
                              <span>{transaction.date}</span>
                              <span>•</span>
                              <span>{transaction.paymentMethod}</span>
                              <span>•</span>
                              <span>Booking: {transaction.bookingId}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-semibold ${
                          transaction.amount > 0 
                            ? 'text-gray-900 dark:text-white' 
                            : 'text-green-600 dark:text-green-400'
                        }`}>
                          {transaction.amount > 0 ? '-' : '+'}${Math.abs(transaction.amount).toFixed(2)}
                        </div>
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(transaction.status)}`}>
                          {transaction.status}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'invoices' && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📄</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Invoice Management
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Download and manage your rental invoices
              </p>
              <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200">
                View All Invoices
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default UserPayments;