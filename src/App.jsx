import React from 'react'
import { useState } from 'react'; 
import './App.css';


export default function App() {
  const [orders, setOrders] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [productName, setProductName] = useState("");
  const [amount, setAmount] = useState("");

  const addOrder = () => {
    
    const newOrder = {
      id: Date.now(), 
      customer: customerName,
      product: productName,
      amount: amount
    };


    setOrders([...orders, newOrder]);


    setCustomerName("");
    setProductName("");
    setAmount("");
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px', fontFamily: 'Arial' }}>
      <h1>Satış Destek Paneli</h1>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
  <input 
    placeholder="Müşteri Adı" 
    value={customerName} 
    onChange={(e) => setCustomerName(e.target.value)} 
  />
  <input 
    placeholder="Ürün Adı" 
    value={productName} 
    onChange={(e) => setProductName(e.target.value)} 
  />
    <input 
    placeholder="Adet" 
    value={amount} 
    onChange={(e) => setAmount(e.target.value)} 
  />
  <button onClick={addOrder}>Ekle</button>
</div>
      <p>Şu an sistemde <strong>{orders.length}</strong> adet sipariş var.</p>
      
      <div style={{ margidnTop: '20px' }}>
        {orders.map((order) => (
          <div key={order.id} className={"cardStyle"}>
            <h3>Müşteri: {order.customer}</h3>
            <p>Ürün: {order.product}</p>
            <small>Miktar: {order.amount}</small>
          </div> 
        ))}
      </div>
    </div>
  );
}