import React from 'react'
import { useContext } from 'react'
import { UserContext } from '../App.jsx'

export const About = () => {

  const {name, user} = useContext(UserContext)

  return (
    <div>Hello, my name is {name} & soon am getting married to {user}</div>
  )
}
