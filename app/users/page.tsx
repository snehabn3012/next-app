import React from 'react'

interface User {
    id: number;
    name: string;
}

const UserPage = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    // next: {revalidate: 10} // get data in every 10 seconds
  });

  const users: User[] = await res.json();

  return (
    <div>
      <h1>Users</h1>
      <ul>
        <p>{new Date().toLocaleTimeString()}</p>
        {users.map(user => <li key={user.id}>{user.name}</li>)}
      </ul>
    </div>
  )
}

export default UserPage
