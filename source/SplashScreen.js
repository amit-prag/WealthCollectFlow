import { Image, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import MainContainer from './Componets/MainContainer'
import { COLORS } from './Constants/Theme'

// Componets


const SplashScreen = ({ navigation }) => {

  useEffect(() => {
    setTimeout(async () => {
      navigation.navigate("Main")
    }, 1500)
  }, [])

  // State
  const [Loading, setLoading] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar backgroundColor={COLORS.white} />

      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: COLORS.white }}>
        {/* <Text style={{
          fontFamily:FONTS.SecondaryBold,
          fontSize:SIZES.font20,
          color:COLORS.Secondary,
          fontWeight:"bold"
        }}>Welcome to Pixsonik</Text> */}
        {/* <Image 
        // source={imgesURL.splashScreenImg}
      style={{width:"100%",height:"100%",resizeMode:"cover"}} /> */}
        <Text style={{ color: COLORS.blackT }}>Amit</Text>
      </View>
    </SafeAreaView>
  )
}

export default SplashScreen

const styles = StyleSheet.create({

})