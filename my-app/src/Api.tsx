import { useEffect, useState } from "react"

function Api() {
    const [data, setdata] = useState([])

    useEffect(() => {
        myApi()
    }, [])
    const myApi = () => (
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(json => setdata(json))

    )
    return (

        <>
            <h1>Api</h1>
            {data && data.map((value: any) => (
                <>
                    <p>  {value.id}</p>

                    <p>{value.username}</p>
                    {/* <p>{value.name}</p> */}
                    {/* <p>{value.address}</p> */}
                    {/* <p>{value.}</p> */}
                </>
            ))}
        </>
    )
}
export default Api