import { ActivityIndicator, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { COLORS } from '../Constants/Theme'



const MainContainer = ({children,Loading,...props}) => {
  return (
    <SafeAreaView pointerEvents={Loading ?'none':undefined} style={styles.Container}>
      <StatusBar  animated={true}
        backgroundColor={COLORS.Secondary}
       />
      {
        Loading==true?(
          <View style={{flex:1,alignItems:"center",justifyContent:"center"}}>
              <ActivityIndicator color={COLORS.Secondary} size={"large"}/>
          </View>
        ):(
          <View style={{flex:1}}>
          {children}
        </View>
        )
      }
    </SafeAreaView>
  )
}

export default MainContainer

const styles = StyleSheet.create({
  Container:{
    flex:1,
    backgroundColor:COLORS.white
  }
})