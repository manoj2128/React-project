import React, { useState } from "react";

function Head() {
    const [store, setstore] = useState<any[]>([]);
    const [name, setname] = useState('');
    const [Age, setAge] = useState('');
    const [phone, setphone] = useState('');
    const [edit, setEdit] = useState<any>();



    const fun = () => {
        setstore([...store, { name, Age, phone }]);
        setname("");
        setAge(" ")
        setphone(' ')
        setTimeout(() => {
            setEdit(false)
        }, 2000)

    }

    const deleteData = (index: any) => {
        const newData = store.filter((value, i) => i !== index);
        setstore(newData);
    }
    const editData = (index: number) => {
        setname(store[index].name);
        setAge(store[index].Age);
        setphone(store[index].phone);
        setEdit(index);
    }

    return (

        <>


            <label htmlFor=" name"  > Name : </label>
            <input type="text" value={name} onChange={(e) => setname(e.target.value)} />
            <label htmlFor="age"  > Age : </label>
            <input type="number" value={Age} onChange={(e) => setAge(e.target.value)} />

            <label htmlFor=" phone"  > Phone Number : </label>
            <input type="number" value={phone} onChange={(e) => setphone(e.target.value)} />
            <button onClick={fun} >Submit</button>

            {store.map((value, index) => (
                <div key={index}>

                    <p>Name : {value.name}</p>
                    <p>Age : {value.Age}</p>
                    <p>Phone Number : {value.phone}</p>
                    <button onClick={() => editData(index)}>Edit</button>
                    <button onClick={() => deleteData(index)}>Delete</button>
                </div>


            ))}




        </>
    )
}
export default Head

