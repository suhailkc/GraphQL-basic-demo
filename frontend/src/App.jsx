import { gql } from '@apollo/client'
import { useQuery } from '@apollo/client/react'

const GET_USERS = gql`
  {
    users {
      id
      name
      age
    }
  }
`

const App = () => {
  
  const { loading, error, data } = useQuery(GET_USERS)

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <div className='h-screen w-full bg-gray-100 flex justify-center items-center'>
      <div>
        <h2 className='text-2xl font-bold text-red-800 mb-3'>Users List</h2>
        <ul className='space-y-1 list-decimal'>
          { data.users.map((user) => (
            <li 
              key={user.id}
              className='text-gray-800'  
            >
              {user.name} - {user.age} years old
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App