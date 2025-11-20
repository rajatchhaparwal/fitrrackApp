import React from 'react'
import { Stack } from 'expo-router'
const RootLayout = () => {
  return (
   <Stack screenOptions={{headerShown:false}}>
    <Stack.Screen name='Splash'/>
    <Stack.Screen name='Index'/>

   </Stack>
  )
}

export default RootLayout;