import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';


function CustomerDetailPage() {
const { id } = useParams();
const [customer, setCustomer] = useState(null);
const [addresses, setAddresses] = useState([]);


useEffect(() => {
axios.get(`http://localhost:5000/api/customers/${id}`).then(res => setCustomer(res.data));
axios.get(`http://localhost:5000/api/customers/${id}/addresses`).then(res => setAddresses(res.data));
}, [id]);


return (
<div>
{customer && (
<>
<h1>{customer.first_name} {customer.last_name}</h1>
<p>Phone: {customer.phone_number}</p>


<h2>Addresses</h2>
<ul>
{addresses.map(a => (
<li key={a.id}>{a.address_details}, {a.city}, {a.state} - {a.pin_code}</li>
))}
</ul>
</>
)}
</div>
);
}
export default CustomerDetailPage;