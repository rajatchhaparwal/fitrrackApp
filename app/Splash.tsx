import { View, Text } from 'react-native'
import React, { useEffect } from 'react'
import SplashScreen from './OnboardingScreen/SplashScreen'
import { router } from 'expo-router'

const Splash = () => {
 useEffect((()=> {
    setTimeout(()=>{
        router.replace('/OnboardingScreen/FirstOnboardingScreen')
    },2000)
 }),[])
 return <SplashScreen/>;
}

export default Splash