import React, { useState } from 'react';
import axios from 'axios';


function CustomerFormPage() {
const [form, setForm] = useState({ first_name: '', last_name: '', phone_number: '' });


const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
const handleSubmit = e => {
e.preventDefault();
axios.post('http://localhost:5000/api/customers', form)
.then(() => alert('Customer added!'))
.catch(err => console.error(err));
};


return (
<form onSubmit={handleSubmit}>
<h1>Add Customer</h1>
<input name="first_name" placeholder="First Name" onChange={handleChange} />
<input name="last_name" placeholder="Last Name" onChange={handleChange} />
<input name="phone_number" placeholder="Phone Number" onChange={handleChange} />
<button type="submit">Save</button>
</form>
);
}
export default CustomerFormPage;