import { View, Text,Pressable ,Image} from 'react-native'
import React from 'react'

const Next_Button_OnbaoardScreen = ({onPress,title = 'next'}) => {
  return (
    <Pressable   
        onPress={onPress}>
        <Image
          alt={title}
          source={require('../../assets/images/OnboardingScreens/Button.png')}
          style={{ width:'100%', resizeMode: 'contain' }}
        />
      </Pressable>
  )
}

export default Next_Button_OnbaoardScreen