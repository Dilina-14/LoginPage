import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import LoginScreen from './src/Components/LoginScreen';
import SignUpScreen from './src/Components/SignUpScreen';
import HomeScreen from './src/Components/HomeScreen';
import Forgot from './src/Components/ForgotPasswordScreen';

const Stack = createNativeStackNavigator();

const App = () => {
  return (

    <NavigationContainer>
       <Stack.Navigator
       screenOptions={{headerShown : false}}> 
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Forgot" component={Forgot} />
      </Stack.Navigator>
    </NavigationContainer>
    
  )
}

export default App

