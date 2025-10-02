import axios from 'axios'
import {useEffect, useState} from 'react'
import { data, Link } from 'react-router-dom';

const Student = ()=> {

    const [student, setStudent] = useState([])

    useEffect(() => {
        axios.get("http://localhost:8081/")
        
        .then(res => setStudent(res.data))  
        .catch(err => console.log(err))  // Affiche les erreurs dans la console
    }, [])

    

   const handleDelete = async (id) => {
        try {
            await axios.delete('http://localhost:8081/student/'+id)
            window.location.reload()
        } catch(err) {
            console.log(err);
        }
    }



  return (
    <div>
       <h1>Student Component</h1>
       <Link to="/create" className='btn btn-primary'>Ajouter</Link>
       <table className='table table-bordered'>
            <thead>
                <tr>
                    <th>Nom</th>
                    <th>Email</th>
                </tr>
            </thead>
            <tbody>
                {
                    student.map((data, i ) => (
                        <tr key={i}>
                            <td>{data.name}</td>
                            <td>{data.email}</td>
                            <td>
                                <Link to={`update/${data.id}`} className='btn btn-primary'>Modifier</Link>
                                <button className='btn btn-danger ms-2' onClick={ e => handleDelete(data.id)}>Supprimer</button>
                            </td>
                            
                        </tr>
                        
                    ))
                }

            </tbody>
       </table>
    </div>
  )
}

export default Student