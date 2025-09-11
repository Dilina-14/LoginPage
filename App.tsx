import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import LoginScreen from './src/Components/LoginScreen';
import SignUpScreen from './src/Components/SignUpScreen';
import Forgot from './src/Components/ForgotPasswordScreen';
import DrawerNavigator from './src/Components/DrawerPanel';

const Stack = createNativeStackNavigator();

const App = () => {
  return (

    <NavigationContainer>
       <Stack.Navigator
       screenOptions={{headerShown : false}}> 
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Forgot" component={Forgot} />
        <Stack.Screen name="HomeDrawer" component={DrawerNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
    
  )
}

export default App

