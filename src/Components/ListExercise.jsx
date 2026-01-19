import { useEffect, useState } from "react"
import api from "../api"


const ListExercise = (props) => {

    const [listExercises, setListExercises] = useState(null)
    const [loading, setLoading] = useState(false)
    const [showList, setShowList] = useState(false)

    const getListExercises = async () => {
        const userId = props.userId
        try {            
            setLoading(true)
            const apiRes = await api.get(`user/${userId}/exercises-by-date`)
            setListExercises(apiRes.data)
        } catch (error) {
            console.error(error)
        } finally {
            setShowList(true) 
        }
    }
    
    useEffect(() => {
        getListExercises()
    }, [props.userId])
    
    return (
        <div>
            {showList ? <div>
                {listExercises.map(item => {
                    return <div className="card m-2">
                         <p>{item.date}</p>
                         {item.exercises.map(i => {
                            return <p>{i.exercise.name}</p>
                         })}
                    </div>
                })}
            </div> : "Loading"}
        </div>
    )
}

export default ListExercise