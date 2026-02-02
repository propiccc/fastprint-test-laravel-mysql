import React, { useState } from "react";
import { FileText, Calendar, User, Building2, Mail, Phone, MapPin, Check, X, Download, Printer, Clock, AlertCircle } from "lucide-react";

const InvoiceDetail = () => {
    const [status, setStatus] = useState("pending");
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [rejectReason, setRejectReason] = useState("");

    const invoice = {
        invoiceNumber: "INV-2024-00123",
        issueDate: "2024-12-20",
        dueDate: "2025-01-20",
        poNumber: "PO-2024-00456",
        status: "pending",

        vendor: {
            code: "VND-001",
            name: "PT. Supplier Teknologi",
            email: "contact@supplier.com",
            phone: "+62 21 1234 5678",
            address: "Jl. Sudirman No. 123, Jakarta Selatan 12190",
            taxId: "01.234.567.8-901.000"
        },

        customer: {
            code: "CST-001",
            name: "PT. Perusahaan Anda",
            email: "finance@perusahaan.com",
            phone: "+62 21 8765 4321",
            address: "Jl. Gatot Subroto No. 456, Jakarta Pusat 10270",
            taxId: "02.345.678.9-012.000"
        },

        items: [
            { id: 1, code: "SRV-001", description: "Web Development Service", quantity: 1, unit: "Project", unitPrice: 25000000, amount: 25000000 },
            { id: 2, code: "SRV-002", description: "Mobile App Development", quantity: 1, unit: "Project", unitPrice: 35000000, amount: 35000000 },
            { id: 3, code: "SRV-003", description: "UI/UX Design", quantity: 2, unit: "Package", unitPrice: 8000000, amount: 16000000 },
            { id: 4, code: "SRV-004", description: "Maintenance & Support (3 months)", quantity: 3, unit: "Month", unitPrice: 5000000, amount: 15000000 },
        ],

        subtotal: 91000000,
        tax: 9100000,
        discount: 0,
        total: 100100000,

        paymentTerms: "Net 30",
        notes: "Payment terms: Net 30 days. Please include invoice number in payment reference.",
        createdBy: "John Doe",
        createdDate: "2024-12-20 09:30:00"
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    const handleApprove = () => {
        setStatus("approved");
    };

    const handleReject = () => {
        if (rejectReason.trim()) {
            setStatus("rejected");
            setShowRejectModal(false);
            setRejectReason("");
        }
    };

    const getStatusBadge = () => {
        const styles = {
            pending: "bg-amber-500 text-white",
            approved: "bg-green-600 text-white",
            rejected: "bg-red-600 text-white"
        };

        const labels = {
            pending: "PENDING",
            approved: "APPROVED",
            rejected: "REJECTED"
        };

        return (
            <span className={`px-4 py-1.5 rounded text-xs font-bold tracking-wider ${styles[status]}`}>
                {labels[status]}
            </span>
        );
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Top Action Bar */}
            <div className="bg-slate-800 text-white">
                <div className="px-4 py-2 flex items-center justify-between border-b border-slate-700">
                    <div className="flex items-center gap-4 text-sm">
                        <span className="text-slate-400">Finance</span>
                        <span className="text-slate-600">&gt;</span>
                        <span className="text-slate-400">Accounts Payable</span>
                        <span className="text-slate-600">&gt;</span>
                        <span className="text-slate-400">Invoices</span>
                        <span className="text-slate-600">&gt;</span>
                        <span className="font-medium">{invoice.invoiceNumber}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded text-sm flex items-center gap-2 transition-colors">
                            <Printer className="w-4 h-4" />
                            Print
                        </button>
                        <button className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded text-sm flex items-center gap-2 transition-colors">
                            <Download className="w-4 h-4" />
                            Export
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="bg-white border-b-2 border-blue-600">
                <div className="px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <FileText className="w-7 h-7 text-blue-600" />
                                <h1 className="text-2xl font-bold text-gray-900">Invoice Details</h1>
                            </div>
                            <p className="text-sm text-gray-600 ml-10">Document Type: Vendor Invoice | Module: AP</p>
                        </div>
                        {getStatusBadge()}
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="p-6">
                <div className="max-w-7xl mx-auto space-y-4">
                    {/* Document Information Panel */}
                    <div className="bg-white border border-gray-300 shadow-sm">
                        <div className="bg-gray-50 border-b border-gray-300 px-4 py-2">
                            <h2 className="font-bold text-sm text-gray-900 uppercase tracking-wide">Document Information</h2>
                        </div>
                        <div className="p-4">
                            <div className="grid grid-cols-4 gap-6">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Invoice Number</label>
                                    <p className="text-sm font-semibold text-gray-900">{invoice.invoiceNumber}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">PO Number</label>
                                    <p className="text-sm font-semibold text-blue-600 cursor-pointer hover:underline">{invoice.poNumber}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Issue Date</label>
                                    <p className="text-sm text-gray-900">{invoice.issueDate}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Due Date</label>
                                    <p className="text-sm text-red-600 font-semibold">{invoice.dueDate}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Payment Terms</label>
                                    <p className="text-sm text-gray-900">{invoice.paymentTerms}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Created By</label>
                                    <p className="text-sm text-gray-900">{invoice.createdBy}</p>
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Created Date</label>
                                    <p className="text-sm text-gray-900">{invoice.createdDate}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Vendor & Customer Panel */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Vendor */}
                        <div className="bg-white border border-gray-300 shadow-sm">
                            <div className="bg-blue-50 border-b border-gray-300 px-4 py-2">
                                <h2 className="font-bold text-sm text-gray-900 uppercase tracking-wide">Vendor Information</h2>
                            </div>
                            <div className="p-4 space-y-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Vendor Code</label>
                                    <p className="text-sm font-semibold text-blue-600">{invoice.vendor.code}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Vendor Name</label>
                                    <p className="text-sm font-semibold text-gray-900">{invoice.vendor.name}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Tax ID (NPWP)</label>
                                    <p className="text-sm text-gray-900">{invoice.vendor.taxId}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Email</label>
                                    <p className="text-sm text-gray-900">{invoice.vendor.email}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Phone</label>
                                    <p className="text-sm text-gray-900">{invoice.vendor.phone}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Address</label>
                                    <p className="text-sm text-gray-900">{invoice.vendor.address}</p>
                                </div>
                            </div>
                        </div>

                        {/* Customer */}
                        <div className="bg-white border border-gray-300 shadow-sm">
                            <div className="bg-green-50 border-b border-gray-300 px-4 py-2">
                                <h2 className="font-bold text-sm text-gray-900 uppercase tracking-wide">Bill To Information</h2>
                            </div>
                            <div className="p-4 space-y-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Customer Code</label>
                                    <p className="text-sm font-semibold text-blue-600">{invoice.customer.code}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Customer Name</label>
                                    <p className="text-sm font-semibold text-gray-900">{invoice.customer.name}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Tax ID (NPWP)</label>
                                    <p className="text-sm text-gray-900">{invoice.customer.taxId}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Email</label>
                                    <p className="text-sm text-gray-900">{invoice.customer.email}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Phone</label>
                                    <p className="text-sm text-gray-900">{invoice.customer.phone}</p>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Address</label>
                                    <p className="text-sm text-gray-900">{invoice.customer.address}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Line Items */}
                    <div className="bg-white border border-gray-300 shadow-sm">
                        <div className="bg-gray-50 border-b border-gray-300 px-4 py-2">
                            <h2 className="font-bold text-sm text-gray-900 uppercase tracking-wide">Line Items</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-slate-100 border-b-2 border-slate-300">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-xs font-bold text-gray-700 uppercase tracking-wider border-r border-slate-300">Item Code</th>
                                        <th className="px-4 py-2 text-left text-xs font-bold text-gray-700 uppercase tracking-wider border-r border-slate-300">Description</th>
                                        <th className="px-4 py-2 text-center text-xs font-bold text-gray-700 uppercase tracking-wider border-r border-slate-300">Unit</th>
                                        <th className="px-4 py-2 text-right text-xs font-bold text-gray-700 uppercase tracking-wider border-r border-slate-300">Qty</th>
                                        <th className="px-4 py-2 text-right text-xs font-bold text-gray-700 uppercase tracking-wider border-r border-slate-300">Unit Price</th>
                                        <th className="px-4 py-2 text-right text-xs font-bold text-gray-700 uppercase tracking-wider">Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {invoice.items.map((item, index) => (
                                        <tr key={item.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} border-b border-gray-200`}>
                                            <td className="px-4 py-3 text-xs font-semibold text-blue-600 border-r border-gray-200">{item.code}</td>
                                            <td className="px-4 py-3 text-xs text-gray-900 border-r border-gray-200">{item.description}</td>
                                            <td className="px-4 py-3 text-xs text-gray-900 text-center border-r border-gray-200">{item.unit}</td>
                                            <td className="px-4 py-3 text-xs text-gray-900 text-right border-r border-gray-200">{item.quantity}</td>
                                            <td className="px-4 py-3 text-xs text-gray-900 text-right border-r border-gray-200">{formatCurrency(item.unitPrice)}</td>
                                            <td className="px-4 py-3 text-xs font-semibold text-gray-900 text-right">{formatCurrency(item.amount)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot className="bg-slate-50 border-t-2 border-slate-300">
                                    <tr>
                                        <td colSpan="5" className="px-4 py-2 text-xs font-bold text-gray-700 text-right uppercase">Subtotal</td>
                                        <td className="px-4 py-2 text-xs font-bold text-gray-900 text-right">{formatCurrency(invoice.subtotal)}</td>
                                    </tr>
                                    <tr className="border-t border-slate-200">
                                        <td colSpan="5" className="px-4 py-2 text-xs font-bold text-gray-700 text-right uppercase">Tax (10%)</td>
                                        <td className="px-4 py-2 text-xs font-bold text-gray-900 text-right">{formatCurrency(invoice.tax)}</td>
                                    </tr>
                                    <tr className="bg-blue-50 border-t-2 border-blue-300">
                                        <td colSpan="5" className="px-4 py-3 text-sm font-bold text-gray-900 text-right uppercase">Total Amount</td>
                                        <td className="px-4 py-3 text-sm font-bold text-blue-600 text-right">{formatCurrency(invoice.total)}</td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>

                    {/* Notes */}
                    <div className="bg-amber-50 border border-amber-300 shadow-sm">
                        <div className="bg-amber-100 border-b border-amber-300 px-4 py-2 flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 text-amber-700" />
                            <h2 className="font-bold text-sm text-gray-900 uppercase tracking-wide">Notes & Terms</h2>
                        </div>
                        <div className="p-4">
                            <p className="text-sm text-gray-900">{invoice.notes}</p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    {status === "pending" && (
                        <div className="bg-white border-2 border-gray-400 shadow-lg">
                            <div className="bg-slate-700 text-white px-4 py-2">
                                <h2 className="font-bold text-sm uppercase tracking-wide">Approval Actions</h2>
                            </div>
                            <div className="p-6 flex items-center justify-center gap-4">
                                <button
                                    onClick={handleApprove}
                                    className="px-8 py-3 bg-green-600 text-white font-bold uppercase text-sm tracking-wider hover:bg-green-700 transition-colors shadow-md flex items-center gap-2"
                                >
                                    <Check className="w-5 h-5" />
                                    Approve
                                </button>
                                <button
                                    onClick={() => setShowRejectModal(true)}
                                    className="px-8 py-3 bg-red-600 text-white font-bold uppercase text-sm tracking-wider hover:bg-red-700 transition-colors shadow-md flex items-center gap-2"
                                >
                                    <X className="w-5 h-5" />
                                    Reject
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Status Messages */}
                    {status === "approved" && (
                        <div className="bg-green-50 border-2 border-green-600 shadow-lg">
                            <div className="bg-green-600 text-white px-4 py-2 flex items-center gap-2">
                                <Check className="w-5 h-5" />
                                <h2 className="font-bold text-sm uppercase tracking-wide">Approved</h2>
                            </div>
                            <div className="p-4">
                                <p className="text-sm text-green-900 font-semibold">This invoice has been approved and is ready for payment processing.</p>
                            </div>
                        </div>
                    )}

                    {status === "rejected" && (
                        <div className="bg-red-50 border-2 border-red-600 shadow-lg">
                            <div className="bg-red-600 text-white px-4 py-2 flex items-center gap-2">
                                <X className="w-5 h-5" />
                                <h2 className="font-bold text-sm uppercase tracking-wide">Rejected</h2>
                            </div>
                            <div className="p-4">
                                <p className="text-sm text-red-900 font-semibold">This invoice has been rejected. Please contact the vendor for clarification.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Reject Modal */}
            {showRejectModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white border-2 border-gray-400 shadow-2xl w-full max-w-md">
                        <div className="bg-red-600 text-white px-4 py-3">
                            <h3 className="font-bold uppercase tracking-wide">Reject Invoice</h3>
                        </div>
                        <div className="p-6">
                            <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">Rejection Reason *</label>
                            <textarea
                                value={rejectReason}
                                onChange={(e) => setRejectReason(e.target.value)}
                                className="w-full px-3 py-2 border-2 border-gray-300 focus:border-red-500 focus:outline-none text-sm"
                                rows="4"
                                placeholder="Enter reason for rejection..."
                            />
                        </div>
                        <div className="bg-gray-100 px-6 py-4 flex justify-end gap-3 border-t border-gray-300">
                            <button
                                onClick={() => setShowRejectModal(false)}
                                className="px-6 py-2 bg-gray-300 text-gray-800 font-bold uppercase text-xs tracking-wider hover:bg-gray-400 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleReject}
                                disabled={!rejectReason.trim()}
                                className="px-6 py-2 bg-red-600 text-white font-bold uppercase text-xs tracking-wider hover:bg-red-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                Confirm Reject
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InvoiceDetail;
