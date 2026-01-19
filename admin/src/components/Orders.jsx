import React, { useEffect, useState } from 'react';
import { adminOrder } from '../api';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [newStatus, setNewStatus] = useState('');

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [dateRange, setDateRange] = useState('all');
    const [sortBy, setSortBy] = useState('createdAt');
    const [sortOrder, setSortOrder] = useState('desc');

    const [currentPage, setCurrentPage] = useState(1);
    const [ordersPerPage] = useState(10);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        fetchOrders();
    }, []);

    useEffect(() => {
        filterAndSortOrders();
    }, [orders, searchTerm, statusFilter, dateRange, sortBy, sortOrder]);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, statusFilter, dateRange, sortBy, sortOrder]);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await adminOrder.getAllOrders();
            setOrders(response.orders);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const filterAndSortOrders = () => {
        let filtered = [...orders];

        // Search filter
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            filtered = filtered.filter(order => {
                const idStr = String(order._id || '').toLowerCase();
                const userStr = typeof order.userId === 'string'
                  ? order.userId.toLowerCase()
                  : `${order.userId?._id || ''} ${order.userId?.email || ''} ${order.userId?.firstname || ''} ${order.userId?.lastname || ''}`.toLowerCase();
                const addrStr = String(order.shippingAddress || '').toLowerCase();
                return idStr.includes(term) || userStr.includes(term) || addrStr.includes(term);
            });
        }

        // Status filter
        if (statusFilter !== 'all') {
            filtered = filtered.filter(order => order.status === statusFilter);
        }

        // Date range filter
        if (dateRange !== 'all') {
            const now = new Date();
            const filterDate = new Date();
            
            switch (dateRange) {
                case 'today':
                    filtered = filtered.filter(order => {
                        const orderDate = new Date(order.createdAt);
                        return orderDate.toDateString() === now.toDateString();
                    });
                    break;
                case 'week':
                    filterDate.setDate(now.getDate() - 7);
                    filtered = filtered.filter(order => new Date(order.createdAt) >= filterDate);
                    break;
                case 'month':
                    filterDate.setMonth(now.getMonth() - 1);
                    filtered = filtered.filter(order => new Date(order.createdAt) >= filterDate);
                    break;
                case 'year':
                    filterDate.setFullYear(now.getFullYear() - 1);
                    filtered = filtered.filter(order => new Date(order.createdAt) >= filterDate);
                    break;
                default:
                    break;
            }
        }

        // Sorting
        filtered.sort((a, b) => {
            let aValue, bValue;
            
            switch (sortBy) {
                case 'totalAmount':
                    aValue = a.totalAmount;
                    bValue = b.totalAmount;
                    break;
                case 'status':
                    aValue = a.status;
                    bValue = b.status;
                    break;
                case 'userId':
                    aValue = (typeof a.userId === 'string' ? a.userId : (a.userId?._id || a.userId?.email || '')).toLowerCase();
                    bValue = (typeof b.userId === 'string' ? b.userId : (b.userId?._id || b.userId?.email || '')).toLowerCase();
                    break;
                case 'createdAt':
                default:
                    aValue = new Date(a.createdAt);
                    bValue = new Date(b.createdAt);
                    break;
            }

            if (sortOrder === 'asc') {
                return aValue > bValue ? 1 : -1;
            } else {
                return aValue < bValue ? 1 : -1;
            }
        });

        setFilteredOrders(filtered);
        setTotalPages(Math.ceil(filtered.length / ordersPerPage));
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleStatusFilterChange = (e) => {
        setStatusFilter(e.target.value);
    };

    const handleDateRangeChange = (e) => {
        setDateRange(e.target.value);
    };

    const handleSortChange = (e) => {
        setSortBy(e.target.value);
    };

    const handleSortOrderChange = () => {
        setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    };

    const clearFilters = () => {
        setSearchTerm('');
        setStatusFilter('all');
        setDateRange('all');
        setSortBy('createdAt');
        setSortOrder('desc');
    };

    const updateOrderStatus = async (orderId, status) => {
        try {
            await adminOrder.updateOrderStatus(orderId, status);
            fetchOrders();
            setShowUpdateModal(false);
            setSelectedOrder(null);
            setNewStatus('');
        } catch (err) {
            alert(`Failed to update order status: ${err.message}`);
        }
    };

    const openUpdateModal = (order) => {
        if (order.paymentStatus !== 'paid') {
            alert('Cannot update order status until payment is received.');
            return;
        }
        setSelectedOrder(order);
        setNewStatus(order.status);
        setShowUpdateModal(true);
    };

    const viewOrderDetails = (order) => {
        setSelectedOrder(order);
    };

    // Pagination logic
    const indexOfLastOrder = currentPage * ordersPerPage;
    const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
    const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const nextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    const prevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-screen text-xl font-semibold">Loading orders...</div>;
    }

    if (error) {
        return <div className="flex justify-center items-center h-screen text-xl font-semibold text-red-600">Error: {error}</div>;
    }

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <h1 className="text-4xl font-extrabold mb-8 text-gray-900 border-b-2 border-blue-500 pb-2">Order Management</h1>

            {/* Search and Filters */}
            <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-4">
                    {/* Search Input */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Search Orders</label>
                        <input
                            type="text"
                            placeholder="Search by order ID, user ID, or address..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    {/* Status Filter */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Status</label>
                        <select
                            value={statusFilter}
                            onChange={handleStatusFilterChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="all">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>

                    {/* Date Range Filter */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Date</label>
                        <select
                            value={dateRange}
                            onChange={handleDateRangeChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="all">All Time</option>
                            <option value="today">Today</option>
                            <option value="week">Last Week</option>
                            <option value="month">Last Month</option>
                            <option value="year">Last Year</option>
                        </select>
                    </div>

                    {/* Sort By */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
                        <select
                            value={sortBy}
                            onChange={handleSortChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="createdAt">Order Date</option>
                            <option value="totalAmount">Total Amount</option>
                            <option value="status">Status</option>
                            <option value="userId">User ID</option>
                        </select>
                    </div>

                    {/* Sort Order */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Sort Order</label>
                        <button
                            onClick={handleSortOrderChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white hover:bg-gray-50"
                        >
                            {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
                        </button>
                    </div>

                    {/* Clear Filters */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Actions</label>
                        <button
                            onClick={clearFilters}
                            className="w-full px-3 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition duration-150 ease-in-out"
                        >
                            Clear Filters
                        </button>
                    </div>
                </div>

                {/* Filter Summary */}
                <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                        Showing {currentOrders.length} of {filteredOrders.length} orders (Page {currentPage} of {totalPages})
                        {(searchTerm || statusFilter !== 'all' || dateRange !== 'all') && (
                            <span className="ml-2">
                                (Filtered: {searchTerm && `"${searchTerm}"`} {statusFilter !== 'all' && `Status: ${statusFilter}`} {dateRange !== 'all' && `Date: ${dateRange}`})
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full table-auto">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {currentOrders.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                                        No orders found matching your criteria.
                                    </td>
                                </tr>
                            ) : (
                                currentOrders.map((order) => (
                                    <tr key={order._id} className="hover:bg-gray-50 transition-colors duration-150">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order._id}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{typeof order.userId === 'string' ? order.userId : (order.userId?._id || order.userId?.email || 'N/A')}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">${order.totalAmount?.toFixed(2) || '0.00'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                                                order.status === 'confirmed' ? 'bg-yellow-100 text-yellow-800' :
                                                order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                'bg-gray-100 text-gray-800'
                                            }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                order.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                                                order.paymentStatus === 'failed' ? 'bg-red-100 text-red-800' :
                                                'bg-gray-100 text-gray-800'
                                            }`}>
                                                {order.paymentStatus || 'pending'}
                                            </span>
                                            {order.paymentReference && (
                                              <div className="text-gray-500 text-xs mt-1">Ref: {order.paymentReference}</div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                            <button
                                                onClick={() => viewOrderDetails(order)}
                                                className="text-blue-600 hover:text-blue-900 transition-colors duration-150"
                                            >
                                                View Details
                                            </button>
                                            <button
                                                onClick={() => openUpdateModal(order)}
                                                className={`transition-colors duration-150 ${order.paymentStatus === 'paid' ? 'text-green-600 hover:text-green-900' : 'text-gray-400 cursor-not-allowed'}`}
                                                disabled={order.paymentStatus !== 'paid'}
                                                title={order.paymentStatus !== 'paid' ? 'Payment pending: cannot update status' : 'Update Status'}
                                            >
                                                Update Status
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 mt-4 rounded-lg shadow-lg">
                    <div className="flex-1 flex justify-between sm:hidden">
                        <button
                            onClick={prevPage}
                            disabled={currentPage === 1}
                            className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>
                        <button
                            onClick={nextPage}
                            disabled={currentPage === totalPages}
                            className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>
                    <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm text-gray-700">
                                Showing <span className="font-medium">{indexOfFirstOrder + 1}</span> to{' '}
                                <span className="font-medium">
                                    {Math.min(indexOfLastOrder, filteredOrders.length)}
                                </span>{' '}
                                of <span className="font-medium">{filteredOrders.length}</span> results
                            </p>
                        </div>
                        <div>
                            <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                <button
                                    onClick={prevPage}
                                    disabled={currentPage === 1}
                                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <span className="sr-only">Previous</span>
                                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </button>
                                
                                {/* Page numbers */}
                                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                    let pageNum;
                                    if (totalPages <= 5) {
                                        pageNum = i + 1;
                                    } else if (currentPage <= 3) {
                                        pageNum = i + 1;
                                    } else if (currentPage >= totalPages - 2) {
                                        pageNum = totalPages - 4 + i;
                                    } else {
                                        pageNum = currentPage - 2 + i;
                                    }
                                    
                                    return (
                                        <button
                                            key={pageNum}
                                            onClick={() => paginate(pageNum)}
                                            className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                                currentPage === pageNum
                                                    ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                                                    : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                                            }`}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                })}
                                
                                <button
                                    onClick={nextPage}
                                    disabled={currentPage === totalPages}
                                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <span className="sr-only">Next</span>
                                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </nav>
                        </div>
                    </div>
                </div>
            )}

            {/* Order Details Modal */}
            {selectedOrder && (
                <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-50">
                    <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-6 text-gray-800">Order Details</h2>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <h3 className="font-semibold text-gray-700">Order ID:</h3>
                                    <p className="text-gray-600">{selectedOrder._id}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-700">User:</h3>
                                    <p className="text-gray-600">{typeof selectedOrder.userId === 'string' ? selectedOrder.userId : (selectedOrder.userId?.email || selectedOrder.userId?._id || 'N/A')}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-700">Total Amount:</h3>
                                    <p className="text-gray-600">${selectedOrder.totalAmount?.toFixed(2) || '0.00'}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-700">Status:</h3>
                                    <p className="text-gray-600 capitalize">{selectedOrder.status}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-700">Payment:</h3>
                                    <p className="text-gray-600 capitalize">{selectedOrder.paymentStatus || 'pending'}</p>
                                    {selectedOrder.paymentReference && (
                                      <p className="text-gray-500 text-sm">Ref: {selectedOrder.paymentReference}</p>
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-700">Shipping Address:</h3>
                                    <p className="text-gray-600">{selectedOrder.shippingAddress || 'N/A'}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-700">Order Date:</h3>
                                    <p className="text-gray-600">{new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-700 mb-2">Items:</h3>
                                <div className="space-y-2">
                                    {(selectedOrder.products && selectedOrder.products.length > 0) ? (
                                      selectedOrder.products.map((item, index) => (
                                        <div key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded-md">
                                          <div>
                                            <p className="font-medium">{item.productId?.name || String(item.productId)}</p>
                                            <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                                          </div>
                                          <p className="font-semibold">${item.price?.toFixed ? item.price.toFixed(2) : item.price}</p>
                                        </div>
                                      ))
                                    ) : (
                                      <p className="text-gray-600">No items found</p>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end mt-6">
                            <button
                                className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-md transition duration-150 ease-in-out"
                                onClick={() => setSelectedOrder(null)}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Update Status Modal */}
            {showUpdateModal && selectedOrder && (
                <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-50">
                    <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
                        <h2 className="text-2xl font-bold mb-6 text-gray-800">Update Order Status</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Order ID: {selectedOrder._id}</label>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Current Status: {selectedOrder.status}</label>
                                <select
                                    value={newStatus}
                                    onChange={(e) => setNewStatus(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="shipped">Shipped</option>
                                    <option value="delivered">Delivered</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex justify-end space-x-3 mt-6">
                            <button
                                className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-md transition duration-150 ease-in-out"
                                onClick={() => {
                                    setShowUpdateModal(false);
                                    setSelectedOrder(null);
                                    setNewStatus('');
                                }}
                            >
                                Cancel
                            </button>
                            <button
                                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition duration-150 ease-in-out"
                                onClick={handleUpdateStatus}
                            >
                                Update
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Orders;