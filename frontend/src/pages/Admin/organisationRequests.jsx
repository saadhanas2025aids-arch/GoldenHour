import { useEffect, useState } from "react"
import API from "../../components/formschema/api"

function OrganisationRequests() {

    const [organisations, setOrganisations] = useState([])

    const updateStatus = async(id, status)=>{
    try{
        await API.patch(`/api/organisations/${id}/status`,
            {status},
            {
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        )
        setOrganisations((prev)=>prev.filter((org)=>org._id !== id))

    }catch(error){
        console.log(error)
    }
}

    useEffect(()=>{
        const fetchOrganisations = async()=>{
            try{
                const response = await API.get("/api/organisations/pending",{
                    headers:{
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                })

                setOrganisations(response.data.data)

            }catch(error){
                console.log(error)
            }
        }

        fetchOrganisations()
    },[])

    return (
        <div className="p-6">
            <h1>Organisation Requests</h1>
            <tbody>
    {organisations.length === 0 ? (
        <tr>
            <td colSpan="5" className="text-center p-6 text-gray-500">
                No organisation requests available.
            </td>
        </tr>
    ) : (
        organisations.map((org)=>(
            <tr key={org._id}>
                <td className="border p-3">{org.organisationName}</td>
                <td className="border p-3">{org.organisationType}</td>
                <td className="border p-3">{org.email}</td>
                <td className="border p-3">{org.status}</td>
                <td className="border p-3">
    <button
        onClick={()=>updateStatus(org._id, "APPROVED")}
        className="bg-green-500 text-white px-3 py-1 rounded"
    >
        Approve
    </button>

    <button
        onClick={()=>updateStatus(org._id, "REJECTED")}
        className="bg-red-500 text-white px-3 py-1 rounded ml-2"
    >
        Reject
    </button>
</td>
            </tr>
        ))
    )}
</tbody>
        </div>
    )
}

export default OrganisationRequests