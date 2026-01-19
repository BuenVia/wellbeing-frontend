import { useEffect, useState } from "react"
import api from "../api"

const SelectUser = (props) => {

    const [users, setUsers] = useState(null)
    const [loading, setLoading] = useState(false)
    const [showList, setShowList] = useState(false)

    const getUsers = async() => {
        try {
        setLoading(true)
        const apiRes = await api.get("/user/all") 
        setUsers(apiRes.data)
        } catch (error) {
            console.error(error);        
        } finally {
            setShowList(true)
        }
    }

    useEffect(() => {
        getUsers()
    }, [])

    const handleChange = (e) => {
        const {name, value} = e.target
        props.getUser(value)
        
    }

    return (
        <div className="card m-1">
            Select User
            <select name="userSelect" onChange={handleChange}>
                <option value="">{showList ? "---Select User---" : "Loading"}</option>
                {showList ? 
                users.map(user => {return <option value={user.id}>{user.firstName} {user.lastName}</option>})
                : null
                }
            </select>
        </div>
    )

}

export default SelectUser