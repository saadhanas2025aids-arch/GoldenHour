
import { useEffect, useState } from "react"
import API from "../../components/formschema/api"

function HospitalDashboard() {

  const [userdata, setUserdata] = useState({})

  useEffect(()=>{
    const fetchUser = async()=>{
      try{
        const response = await API.get("/api/users/profile",{
          headers:{
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        })

        setUserdata(response.data.data)

      }catch(error){
        console.log(error)
      }
    }

    fetchUser()
  },[])

  return (
    <div>
      <h2>Hospital Dashboard</h2>
      <p>Welcome to GoldenHour Hospital Panel.</p>

      <div className="bg-white p-5 rounded-lg shadow my-5">
        <h3 className="font-bold text-lg mb-3">Hospital Profile</h3>
        <p>Name: {userdata.name}</p>
        <p>Email: {userdata.email}</p>
        <p>Role: {userdata.role}</p>
      </div>

      <h3>Hospital Management</h3>
      <p>View emergency requests and manage hospital availability.</p>
    </div>
  );
}

export default HospitalDashboard;
