'use client'

import { useState } from 'react';


export default function Page() {
  const [domainError,setDomainError]=useState('')
  const [message,setMessage]=useState('')
  const [formData,setFormData]=useState({
  name:'',
  regNo:'',
  department:'',
  branch:'',
  phone:'',
  srmEmail:'',
  personalEmail:'',
  domain1:'',
  domain2: ''
  });
  const domainOptions=[
    'SAMBED',
    'SIESED',
    'MCSOCD: Content and Sponsorships',
    'MCSOCD: VFX GFX',
    'SPACED: Coding',
    'SPACED: WebDev',
  ]
  const handleSubmit=async (e)=>{
    e.preventDefault()
    try{

      const res= await fetch('http://127.0.0.1:8000/register',{
      method:'POST',
      headers:{
        'Content-Type':'application/json',
      },
      body:JSON.stringify(formData)
    });
    const result = await res.json()
    if (res.ok) {
    setMessage('✅ Registration successful!');
    console.log(result.data); // can be used to show confirmati
    // on
    } 
     if (!res.ok) {
      const errorMessage =
        result?.detail?.[0]?.msg || result?.detail || "Something went wrong";
      setMessage(`❌ Error: ${errorMessage}`);
    } else {
      setMessage("✅ Successfully registered!");
    }
    }catch{
       setMessage("❌ Network error or backend not running.");
    }
   
    
  };
  const handleChange=(e)=>{
    const {name,value}=e.target
    if(name==='domain1'&& formData.domain2===value || name === 'domain2' && formData.domain1 === value) {
      setDomainError('Same domains not allowed')
    } else {
       setDomainError('');
    }

    setFormData({
       ...formData,
       [e.target.name]:e.target.value

    });
   console.log(`${e.target.value}`)
  }
  return (
    <div>
      <h1>Registration Form</h1>
      <form>
          <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required className="w-full p-2 border rounded" />
          <input name="regNo" placeholder="Registration No." value={formData.regNo} onChange={handleChange} required className="w-full p-2 border rounded" />
          <input name="department" placeholder="Department" value={formData.department} onChange={handleChange} required className="w-full p-2 border rounded" />
          <input name="branch" placeholder="Branch" value={formData.branch} onChange={handleChange} required className="w-full p-2 border rounded" />
          <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required className="w-full p-2 border rounded" />
          <input name="srmEmail" placeholder="SRM Email" value={formData.srmEmail} onChange={handleChange} required className="w-full p-2 border rounded" />
          <input name="personalEmail" placeholder="Personal Email" value={formData.personalEmail} onChange={handleChange} required className="w-full p-2 border rounded" />
          <label>Select your Domain</label>
          <select
            name="domain1"
            value={formData.domain1}
            required
            onChange={handleChange}


          >
            <option>--Select Domain--</option>
            {domainOptions.map((domain,index)=>(
             <option key={index} value={domain}>{domain}</option>
          ))}</select>
              <label>Select your Domain</label>
          <select
            name="domain2"
            value={formData.domain2}
            
            onChange={handleChange}


          >
            <option>--Select Domain--</option>
            {domainOptions.map((domain,index)=>(
             <option key={index} value={domain}>{domain}</option>
          ))}</select>
          {domainError && (
            <p className="text-red-500 text-sm mt-1">{domainError}</p>
          )}
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded" onClick={handleSubmit}>Submit</button>
          {message && <p className="mt-4 text-center">{message}</p>}

      </form>
    </div>
  )

}