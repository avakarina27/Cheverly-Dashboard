import React from 'react'
import Header from './Header'

const Body = ({children}) => {
  return (
    <div className='flex'>
        <div className='flex flex-col w-full'>
            <Header/>
            <main className="p-6"> {children} </main>

        </div> 
        
    </div>
  )
}

export default Body