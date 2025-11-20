import { View, Text ,Image } from 'react-native'
import React from 'react'
import Next_Button_OnbaoardScreen from '@/app/components/Next_Button_OnbaoardScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router'

const FirstOnboardingScreen = () => {
  const handleNext = () =>{
    console.log("pressed")
    router.replace('/OnboardingScreen/SecondOnboardingScreen')
  }
  return (
 <SafeAreaView >
    <View>
      <Image alt='OnboardScreen'
      source={require('@/assets/images/OnboardingScreens/Frame.png')} 
      style={{
        resizeMode:'contain',
      }}/>
      <View style={{width:'80%',alignItems:'center',justifyContent:'center'}}>
      <Text style={{}}>Track Your Goal</Text>
      <Text style={{textAlign:'center'}}>Don't worry if you have trouble determining your goals,
         We can help you determine your goals and track your goals</Text>
         </View>
      <Next_Button_OnbaoardScreen onPress={handleNext}/>
    </View>
    </SafeAreaView>
  )
}

export default FirstOnboardingScreen