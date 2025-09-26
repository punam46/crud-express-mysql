import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Student = () => {

    const [student,setStudent]=useState([])
useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:8000/");
      console.log(setStudent(res.data));
    } catch (err) {
      console.error(err);
    }
  };

  fetchData(); // Call the async function inside useEffect
}, []);
    
    
    const handleDelete=async (id) => {
        try {
            await axios.delete('http://localhost:8000/delete/' + id)
            window.location.reload()
        } catch (err) {
            console.log(err)
        }
    } 
  return (
    <div className="flex h-screen justify-center bg-pink-200 items-center ">
          <div className="w-[75%] bg-white rounded-2xl p-3">
             <Link to="/create" className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">
  Add
</Link>
  
              <table className="min-w-full border-collapse border border-gray-200">
  <thead>
    <tr>
      <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">Email</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">Action</th>
    </tr>
  </thead>
  <tbody>
    {
        student.map((data, i) => (
            <tr key={i}>
                <td>{data.Name}</td>
                <td>{data.Email}</td>
                <td>
                    <div className="space-x-2 flex gap-4">
  <Link to={`update/${data.ID}`} className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-3 gap-2 rounded">
    Update
  </Link>
  <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-3 rounded" onClick={(e)=>handleDelete(data.ID)}>
    Delete
  </button>
</div>

                </td>
            </tr>
        ))                  
    }
  </tbody>
</table>
  
      </div>
    </div>
  )
}

export default Student
