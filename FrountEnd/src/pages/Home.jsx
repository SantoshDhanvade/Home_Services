import { use, useState } from 'react';
import CustomerDashBord from '../components/customer/CustomerDashBord.jsx';
import ProviderDashBord from '../components/provider/ProviderDashBord.jsx';




export default function Home() {
    const [role,setRole]= useState("Customer");
    useState(()=>{
        const savedRole = localStorage.getItem("role");
        if(savedRole){
            if(typeof savedRole === 'string'){
              const lower = savedRole.toLowerCase();
              if(lower === 'customer') setRole('Customer');
              else if(lower === 'provider') setRole('Provider');
              else setRole(savedRole);
            } else {
              setRole(savedRole);
            }
        }
    },[]);
    return (
        <>
            {role==="Provider" ?  <ProviderDashBord/> : <CustomerDashBord/> }  
        </>
    );
}