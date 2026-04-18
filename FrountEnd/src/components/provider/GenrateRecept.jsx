import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

import { getBookingById, getProviderById, getCustomerById } from '../../javaScript/api.js';
import '../../css/genrateRecipt.css';
import ReceptLogo from '../../assets/ReceptLogo.jpg';

export default function GenrateRecept() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const bookingId = searchParams.get('bookingId');
  
  const [booking, setBooking] = useState(null);
  const [provider, setProvider] = useState(null);
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form States
  const [items, setItems] = useState([{ id: Date.now(), name: '', cost: 0, gst: 18 }]);
  const [workCharges, setWorkCharges] = useState(0);
  const [paymentMode, setPaymentMode] = useState('Cash');

  useEffect(() => {
    async function fetchData() {
      if (!bookingId) {
          setLoading(false);
          return;
      }
      try {
        const bookingData = await getBookingById(bookingId);
        setBooking(bookingData);

        // Fetch Provider
        const providerId = localStorage.getItem('userId');
        if (providerId) {
            const providerData = await getProviderById(providerId);
            setProvider(Array.isArray(providerData) ? providerData[0] : providerData);
        } else {
            const fallbackData = await getProviderById("1");
            setProvider(fallbackData);
        }

        // Fetch Customer
        if (bookingData?.customerId) {
            const customerData = await getCustomerById(bookingData.customerId);
            setCustomer(customerData);
        }
      } catch (error) {
        console.error("Error fetching data for receipt:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [bookingId]);

  const handleAddItem = () => {
    setItems([...items, { id: Date.now(), name: '', cost: 0, gst: 18 }]);
  };

  const handleRemoveItem = (id) => {
    if (items.length > 1) {
        setItems(items.filter(item => item.id !== id));
    }
  };

  const handleItemChange = (id, field, value) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handlePrint = () => {
    window.print();
  };

  // Calculations
  const calculateItemTotal = (cost, gst) => {
    const c = parseFloat(cost) || 0;
    const g = parseFloat(gst) || 0;
    return c + (c * g / 100);
  };

  const productsTotal = items.reduce((sum, item) => sum + calculateItemTotal(item.cost, item.gst), 0);
  const finalTotal = productsTotal + (parseFloat(workCharges) || 0);

  if (loading) return <div className="loading" style={{padding: '20px', color: '#fff'}}>Loading details...</div>;

  return (
    <div className="receipt-page-wrapper">
        
        {/* NO-PRINT CONTROLS AREA (MOVED TO TOP) */}
        <div className="no-print controls-area">
            <div className="controls-header">
                <h2>Receipt Actions</h2>
                <div className="control-buttons">
                    <button onClick={() => navigate(-1)} className="btn btn-secondary">← Back</button>
                    <button onClick={handlePrint} className="btn btn-primary">🖨️ Print / Save PDF</button>
                </div>
            </div>

            <div className="controls-options">
                <div className="payment-select-group">
                    <label>Payment Mode:</label>
                    <select value={paymentMode} onChange={(e) => setPaymentMode(e.target.value)} className="inline-input">
                        <option value="Cash">Cash</option>
                        <option value="Online">Online / UPI</option>
                        <option value="Card">Credit/Debit Card</option>
                    </select>
                </div>
                <p className="tip-text">
                    Tip: Edit items, prices, and work charges directly on the receipt preview below. Input boxes and borders will be hidden automatically when printing.
                </p>
            </div>
        </div>

        {/* PRINTABLE RECEIPT AREA */}
        <div className="receipt-container" id="printable-receipt">
            <div className="watermark">
                <h1>Home Service Provider</h1>
            </div>
            
            <div className="receipt-header">
                <h1>Home Service Provider</h1>
                <p>Tax Invoice / Service Receipt</p>
                <div className="receipt-meta">
                    <span>Date: {new Date().toLocaleDateString()}</span>
                    <span>Invoice #: {Math.floor(Math.random() * 100000)}</span>
                </div>
            </div>

            <div className="parties-info">
                <div className="provider-box">
                    <h3>Service Provider</h3>
                    <p><strong>{provider?.name || 'Provider Name'}</strong></p>
                    <p>📞 {provider?.phone || 'N/A'}</p>
                    <p>✉️ {provider?.email || 'N/A'}</p>
                    <p>📍 {provider?.district || ''}, {provider?.state || ''}</p>
                </div>
                
                <div className="customer-box">
                    <h3>Billed To (Customer)</h3>
                    <p><strong>{customer?.name || booking?.customerName || 'Customer Name'}</strong></p>
                    <p>📞 {customer?.phone || booking?.customerPhone || 'N/A'}</p>
                    <p>✉️ {customer?.email || booking?.customerEmail || 'N/A'}</p>
                    <p>📍 {customer?.district || booking?.address || 'N/A'}</p>
                </div>
            </div>

            {/* EDITABLE TABLE */}
            <table className="receipt-table editable-table">
                <thead>
                    <tr>
                        <th width="5%">Sr.</th>
                        <th width="40%">Product / Description</th>
                        <th width="20%">Base Cost (₹)</th>
                        <th width="15%">GST %</th>
                        <th width="15%">Total (₹)</th>
                        <th width="5%" className="no-print"></th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item, index) => (
                        <tr key={item.id}>
                            <td>{index + 1}</td>
                            <td>
                                <input 
                                    type="text" 
                                    className="table-input"
                                    placeholder="Enter item name" 
                                    value={item.name} 
                                    onChange={(e) => handleItemChange(item.id, 'name', e.target.value)} 
                                />
                            </td>
                            <td>
                                <input 
                                    type="number" 
                                    className="table-input"
                                    placeholder="0.00" 
                                    value={item.cost || ''} 
                                    onChange={(e) => handleItemChange(item.id, 'cost', e.target.value)} 
                                />
                            </td>
                            <td>
                                <select 
                                    className="table-input"
                                    value={item.gst} 
                                    onChange={(e) => handleItemChange(item.id, 'gst', e.target.value)}
                                >
                                    <option value="0">0%</option>
                                    <option value="5">5%</option>
                                    <option value="12">12%</option>
                                    <option value="18">18%</option>
                                    <option value="28">28%</option>
                                </select>
                            </td>
                            <td className="calc-total">
                                ₹ {calculateItemTotal(item.cost, item.gst).toFixed(2)}
                            </td>
                            <td className="no-print text-center">
                                <button onClick={() => handleRemoveItem(item.id)} className="btn-remove-icon">✖</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            <button onClick={handleAddItem} className="btn-add-row no-print">+ Add Item</button>

            {/* HORIZONTAL TOTALS */}
            <div className="horizontal-totals">
                <div className="total-box">
                    <span>Products Total</span>
                    <strong>₹ {productsTotal.toFixed(2)}</strong>
                </div>
                <div className="total-box">
                    <span>Work / Labor Charges</span>
                    <div className="inline-input-wrapper">
                        <span className="currency-symbol">₹</span>
                        <input 
                            type="number" 
                            className="table-input bold-input"
                            value={workCharges || ''} 
                            onChange={(e) => setWorkCharges(e.target.value)} 
                            placeholder="0.00"
                        />
                    </div>
                </div>
                <div className="total-box grand-total-box">
                    <span>Grand Total</span>
                    <strong>₹ {finalTotal.toFixed(2)}</strong>
                </div>
            </div>

            <div className="payment-mode-display">
                Payment Mode: <strong>{paymentMode}</strong>
            </div>

            <div className="receipt-footer">
                <p>Thank you for choosing Home Service Provider!</p>
                <p>For any queries, please contact the service provider directly.</p>
                <div className="signature-area">
                    <div className="sig-line">Provider Signature</div>
                    <div className="sig-line">Customer Signature</div>
                </div>
            </div>
        </div>
    </div>
  );
}