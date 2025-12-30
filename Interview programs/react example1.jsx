import { useState, useEffect } from 'react';

export function App() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState(null);

  useEffect(() => {
    fetchUserData(filter);
  }, [filter]);

  async function fetchUserData(filter) {
    let url = 'https://dummyjson.com/users'
    let userResponse = await fetch('https://dummyjson.com/users').then(res =>
      res.json()
    );
    setUsers(userResponse.users);
  }

  const handleFilter = (e) => {
      setFilter(filter => ({...filter,[e.target.name]: e.target.value}))
  }

  return (
    <>
      <div>
        <h2>User List</h2>
        <form onSubmit={() => setFilter}>
          <select name='gender' onChange={e => handleFilter(e)}>
            <option value='male'>Male</option>
            <option value='female'>Female</option>
            <option value='all'>All</option>
          </select>
        </form>
        <div>
          {users.map(user => (
            <div>
              {user.firstName}, {user.gender}, {user.age}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// return <h1>Hello world</h1>
// }
