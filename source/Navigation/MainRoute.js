import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

// Screens
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import SplashScreen from '../SplashScreen';
import MainStack from './MainStack';
import AuthStack from './AuthStack';
import { Provider } from 'react-redux';


// Stack Navigtor
const Stack= createStackNavigator()

const Route=()=>{
    return(
        <NavigationContainer>
            <Stack.Navigator 
            initialRouteName='SplashScreen'
            screenOptions={{
                headerShown:false
            }}
            >
                <Stack.Screen name="SplashScreen" component={SplashScreen}/>
                <Stack.Screen name="MainStack" component={MainStack}/>
                <Stack.Screen name='AuthStack' component={AuthStack}/>
            </Stack.Navigator>
        </NavigationContainer>
    )
}

const MainRoute = () => {
  return (
    // <Provider store={Store}>
    <GestureHandlerRootView style={{flex:1}}>
     <Route/>
    </GestureHandlerRootView>
    // </Provider>
  )
}

export default MainRoute

const styles = StyleSheet.create({})