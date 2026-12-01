
import { useEffect, useState } from "react";
import API from "../../components/formschema/api";

function AdminUserDetails() {

    const [userdata, setUserdata] = useState([]);

    useEffect(() => {

const getdata = async () => {
try {
const response = await API.get("/api/users/getusers");

  if (response.data.success === true) {
  setUserdata(response.data.data);
      } else {
     console.log(response.data.message);
  }

 } catch (error) {
  console.error(error.response?.data);
            }
        };

 getdata();

    }, []);

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold mb-2">
      User Details
            </h1>

            <p className="text-gray-500 mb-6">
 View and manage registered users in GoldenHour.
            </p>

 <div className="bg-white p-5 rounded-lg shadow">

 <table className="w-full border-collapse">
<thead>
<tr className="bg-gray-100">
  <th className="border p-3 text-left">S.NO</th>
  <th className="border p-3 text-left">USER ID</th>
   <th className="border p-3 text-left">NAME</th>
   <th className="border p-3 text-left">EMAIL</th>
    <th className="border p-3 text-left">ROLE</th>
   <th className="border p-3 text-left">STATUS</th>
</tr>
</thead>

<tbody>
{userdata.map((user, index) => (
<tr key={user._id}>
<td className="border p-3">{index + 1}</td>
<td className="border p-3">{user._id}</td>
<td className="border p-3">{user.name}</td>
<td className="border p-3">{user.email}</td>
 <td className="border p-3">{user.role}</td>
<td className="border p-3">
   {user.isActive && "Active"}
 {!user.isActive && "Inactive"}
 +</td>
 </tr>
  ))}

 </tbody>

</table>

</div>

</div>
    );
}

export default AdminUserDetails;
