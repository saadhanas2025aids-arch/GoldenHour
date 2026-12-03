
function DispatcherDashboard() {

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
      <h2>Dispatcher Dashboard</h2>
      <p>Welcome to GoldenHour Dispatcher Panel.</p>

      <div className="bg-white p-5 rounded-lg shadow my-5">
        <h3 className="font-bold text-lg mb-3">Dispatcher Profile</h3>
        <p>Name: {userdata.name}</p>
        <p>Email: {userdata.email}</p>
        <p>Role: {userdata.role}</p>
      </div>

      <h3>Emergency Management</h3>
      <p>Manage emergency requests and coordinate ambulances with hospitals.</p>
    </div>
  );
}

export default DispatcherDashboard;
