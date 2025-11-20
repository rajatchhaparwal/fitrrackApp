import { View, Text ,Image } from 'react-native'
import React from 'react'
import Next_Button_OnbaoardScreen from '@/app/components/Next_Button_OnbaoardScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';


const SecondOnboardingScreen = () => {
  const handelNext = () =>{
    console.log("pressed")
    router.replace('/OnboardingScreen/ThirdOnboardingScreen')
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
      <Text style={{}}></Text>
      <Text style={{textAlign:'center'}}></Text>
         </View>
      <Next_Button_OnbaoardScreen onPress={handelNext}/>
    </View>
    </SafeAreaView>
  )
}

export default SecondOnboardingScreen