import axios from "axios"
import { useState } from "react"


const useFetch = (url) => {

    const [infoApi, setInfoApi] = useState([]);

    const getApi = () => {

        axios.get(url)        
            .then(res => {
                setInfoApi(res.data);
            })
            .catch(err => {
                console.log('Error al resolver la petición', err);
            })
            
    }

    const putInfo = (id, putData) => {
        axios.put(`${url}/${id}`, putData)
        .then(res => {
            setInfoApi((prevData) => 
            prevData.map((item) => (item.id === id ? res.data : item))
            );
            console.log('Datos actualizados con exito');
        })
        .catch(err => {
            console.log('Error al actualizar los datos', err);
        })
    }

    return [infoApi, getApi, putInfo];
}

export default useFetch