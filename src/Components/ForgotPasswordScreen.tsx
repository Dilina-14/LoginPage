import { StyleSheet, Text, View,TextInput,ImageBackground,TouchableOpacity } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';

const ForgotPasswordScreen = () => {

    const navigation = useNavigation();
    const GoLogin = () => {
        navigation.navigate("Login" as never);
    }
  return (
    <View style = {styles.container}>
        <ImageBackground
         style ={styles.ImageBackground}
         source={require('../Assets/Paperstyle.jpeg')}>
             <View>
            
            <Text style = {styles.text}>Reset Password</Text>
        </View>


        <View style = {styles.InputContainer}>
            <Icon name="user" size={24} color="grey" style = {styles.icon}/>
            <TextInput placeholder = "Enter old Password..." style = {styles.InputText} />
        </View>

         <View style = {styles.InputContainer}>
            <Icon name="lock" size={24} color="grey" style = {styles.icon}/>
            <TextInput placeholder = "Enter new Password..." style = {styles.InputText} />
        </View>


        <TouchableOpacity onPress = {GoLogin} style = {styles.ResetButton}>
            <Text style = {styles.ResetText}>
                Reset
            </Text>
            <Entypo name="login" size={24} color="black" style = {styles.ResetIcon}/>
        </TouchableOpacity>

        
        
        </ImageBackground>
        
        
       
      
    </View>
    
  )
}

export default ForgotPasswordScreen

const styles = StyleSheet.create({
    text:{
        color:'white',
        textAlign:'center',
        fontSize:50,
        fontWeight:'500',
        marginTop:130,
        marginBottom:100,
        
    },
    container:{
        flex:1,
    },
   
    ImageBackground:{
        resizeMode:'cover',
        flex:1,
    },
    InputContainer:{
        flexDirection:'row',
        backgroundColor:'#FFF',
        borderRadius:20,
        marginHorizontal:40,
        marginVertical:20,
        alignItems:'center',
        height:50
        
    },
    InputText:{
        padding:15,
        fontSize:18,
    },
    icon:{
        marginLeft:15
    },
    ForgotPassword:{
        alignSelf:'flex-end',
        marginTop:-7,
        marginRight:45
    },
    forgotText:{
        color:'white',
        fontSize:16,
        fontWeight:'500'
    },
    ResetButton:{
        flexDirection:'row',
        marginRight:30,
        alignSelf:'flex-end',
        marginTop:20,
        alignItems:'center',
        padding:10,
    },
    ResetText:{
        color:'black',
        fontSize:30,
        fontWeight:'bold',
    },
    ResetIcon:{
        marginLeft:15,
        borderWidth:1,
        borderColor:'grey',
        padding:7,
        borderRadius:15,
        backgroundColor:'white'
    },
    
    

})