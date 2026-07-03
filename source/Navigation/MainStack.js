import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import Home from '../ViewScreen/HomeScreen/Home';

// Screen
// import Home from '../Views/MainScreen/Home';


// Main Stack
const Main= createStackNavigator();

const MainStack = () => {
  return (

    <Main.Navigator
    initialRouteName='Home'
    screenOptions={{
        headerShown:false,
    }}
    >
    <Main.Screen name='Home' component={Home}/>
    </Main.Navigator>
  )
}

export default MainStack

const styles = StyleSheet.create({})