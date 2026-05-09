// Call a public API "https://jsonplaceholder.typicode.com/users" and display list of users 
// once on component load.

import React, { useState , useEffect } from 'react'

function Lab17_4() {
    const [data, setData] = useState([])

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data => setData(data))
    }, [])

  return (
    <>
      <div>
            {data.map(data => (
                <ul key={data.id}>
                    <hr />
                    <br />
                    <li>Id = {data.id}</li>
                    <li>Name = {data.name}</li>
                    <li>Username = {data.username}</li>
                    <li>Email = {data.email}</li>
                    <li>Address = {data.address.street}, {data.address.suite}, {data.address.city}, {data.address.zipcode}</li>
                    <li>Website = {data.website}</li>
                    <li>Phone = {data.phone}</li>
                    <li>Company = {data.company.name}</li>
                    <hr />
                    <br />
                </ul>
            ))}
      </div>
    </>
  )
}

export default Lab17_4
