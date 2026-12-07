import { useEffect, useState } from "react"
import API from "../../components/formschema/api"


function AdminDashboard() {
  const [userdata, setUserdata] = useState({})
  const [stats, setStats] = useState({})
  useEffect(()=>{
    const fetchStats = async()=>{
        try{
            const response = await API.get("/api/organisations/stats")
            setStats(response.data.data)
        }catch(error){
            console.log(error)
        }
    }

    fetchStats()
},[])
  useEffect(()=>{
    const fetchUser = async()=>{
        try{
            const response = await API.get("/api/users/profile",{
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            console.log(response.data)
            setUserdata(response.data.data)

        }catch(error){
            console.log(error)
        }
    }

    fetchUser()
},[])



  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-2">
        Admin Dashboard
      </h1>

      <p className="text-gray-500 mb-6">
        Welcome to the GoldenHour Admin Dashboard.
      </p>
      <div className="bg-white p-5 rounded-lg shadow mb-6">
    <h2 className="font-bold text-lg mb-3">Admin Profile</h2>
    <p>Name: {userdata.name}</p>
    <p>Email: {userdata.email}</p>
    <p>Role: {userdata.role}</p>
</div>

      <div className="grid grid-cols-3 gap-4">

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Total Hospitals</h2>
          <p className="text-2xl font-bold">{stats.totalHospitals}</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Ambulance Services</h2>
<p className="text-2xl font-bold">{stats.totalAmbulance}</p>        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-gray-500">Pending Requests</h2>
<p className="text-2xl font-bold">{stats.pendingRequests}</p>        </div>

      </div>

    </div>
  )
}

export default AdminDashboard
