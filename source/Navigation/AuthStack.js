import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

// Components
import MainContainer from '../Componets/MainContainer'
import { createStackNavigator } from '@react-navigation/stack'
// Screen
import LoginScreen from '../ViewScreen/AuthScreen/LoginScreen';



const Auth = createStackNavigator();

const AuthStack = () => {
  return (
    <Auth.Navigator
    screenOptions={{
        headerShown:false
    }}
    >
    <Auth.Screen name='LoginScreen' component={LoginScreen}/>
    </Auth.Navigator>
  )
}

export default AuthStack

const styles = StyleSheet.create({})