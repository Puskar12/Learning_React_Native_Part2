import { View, Text } from 'react-native'
import React from 'react'

const WelcomeText = () => {
  return (
    <>
      <Text
      style={{
        fontSize:40,
        fontWeight:500,
      }}
      >Welcome to</Text>
      <Text
      style = {{
        color:"#E25350",
        fontSize:40,
        fontWeight:500,
      }}
      >My App</Text>
      </>
  )
}

export default WelcomeText