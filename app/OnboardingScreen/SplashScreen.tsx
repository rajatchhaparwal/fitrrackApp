import { View, Text ,Image } from 'react-native'
import React from 'react'
import { LinearGradient } from "expo-linear-gradient";

const SplashScreen = () => {
  return (
    <LinearGradient 
    colors={["#92A3FD", "#5c88b4ff"]}
    style={{alignItems:'center',justifyContent:'center',flex:1, width:'100%',height:'100%',backgroundColor:"linear-gradient(270deg,rgba(146, 163, 253, 1) 0%, rgba(157, 206, 255, 1) 100%)"}}>
      <Image
        source={require('@/assets/images/_fittract_logo.png')}
        style={{ width: 200, height: 200, resizeMode: "contain" }}
      />
      <Text style={{color:'#4f4f4fff'}}>Everybody Can Train</Text>
    </LinearGradient>
  )
}

export default SplashScreen;