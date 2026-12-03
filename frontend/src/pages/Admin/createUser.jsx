import { useState } from "react";
import API from "../../components/formschema/api";
import { useLocation } from "react-router-dom";

function CreateUser() {
    const location = useLocation();

    const [userdata, setUserdata] = useState({
        name: "",
        email: "",
        password: "",
        role: "",
        organisationId: ""
    });

    const handleChange = (e) => {
        setUserdata({
            ...userdata,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await API.post("/api/users/create", userdata, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });

        if (response.data.success === true) {
            alert(response.data.message);

            setUserdata({
                name: "",
                email: "",
                password: "",
                role: "",
                organisationId: ""
            });
        }

    } catch (error) {
        console.log(error.response?.data);
        alert(error.response?.data?.message || "User creation failed");
    }
};

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold mb-4">
                Create User
            </h1>
            <div className="bg-white p-6 rounded-lg shadow max-w-lg">

    <form onSubmit={handleSubmit} className="space-y-4">

        <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={userdata.name}
            onChange={handleChange}
            className="w-full border p-3 rounded"
        />

        <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={userdata.email}
            onChange={handleChange}
            className="w-full border p-3 rounded"
        />

        <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={userdata.password}
            onChange={handleChange}
            className="w-full border p-3 rounded"
        />

        <select
    name="role"
    value={userdata.role}
    onChange={handleChange}
    className="w-full border p-3 rounded"
>
    <option value="">Select Role</option>

    {location.pathname === "/admin/createuser" && (
        <>
            <option value="DISPATCHER">Dispatcher</option>
            <option value="HOSPITAL_ADMIN">Hospital Admin</option>
            <option value="AMBULANCE_ADMIN">Ambulance Admin</option>
        </>
    )}

    {location.pathname === "/hospital/createuser" && (
        <option value="HOSPITAL_STAFF">Hospital Staff</option>
    )}

    {location.pathname === "/ambulance/createuser" && (
        <option value="AMBULANCE_CREW">Ambulance Crew</option>
    )}
</select>

        <button
    type="submit"
    className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
>
    Create User
</button>

    </form>

</div>

        </div>
    );
}

export default CreateUser;