import { StyleSheet, Text, View,TextInput,ImageBackground,TouchableOpacity } from 'react-native'
import React, {useRef} from 'react'
import Icon from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {

    const passwordRef = useRef<TextInput>(null);

    const navigation = useNavigation();
    const handleRegister = () => {
        navigation.navigate("SignUp" as never);
    }

    const GoHome = () => {
        navigation.navigate("HomeDrawer" as never);
    }

    const ForgotPassword = () => {
        navigation.navigate("Forgot" as never);
    }
  return (
    <View style = {styles.container}>
        <ImageBackground
         style ={styles.ImageBackground}
         source={require('../Assets/Paperstyle.jpeg')}>
             <View>
            
            <Text style = {styles.text}>Hello</Text>
        </View>

        <View>
            <Text style ={styles.signInText}>Sign in to your account</Text>
        </View>

        <View style = {styles.InputContainer}>
            <Icon name="user" size={24} color="grey" style = {styles.icon}/>
            <TextInput placeholder = "Username..." style = {styles.InputText} onSubmitEditing={() => passwordRef.current.focus()}/>
        </View>

         <View style = {styles.InputContainer}>
            <Icon name="lock" size={24} color="grey" style = {styles.icon}/>
            <TextInput placeholder = "Password..." style = {styles.InputText} secureTextEntry = {true} multiline = {false} ref={passwordRef}/>
        </View>
        <TouchableOpacity onPress = {ForgotPassword} style = {styles.ForgotPassword}>
            <Text style = {styles.forgotText}>
                forgot Password?
            </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={GoHome} style = {styles.loginButton}>
            <Text style = {styles.loginText}>
                Login
            </Text>
            <Entypo name="login" size={24} color="black" style = {styles.loginIcon}/>
        </TouchableOpacity>

        <View style={styles.RegisterContainer}>
            <Text style= {styles.RegisterText}>Dont have an account?</Text>
            <TouchableOpacity onPress={handleRegister}>
                <Text style= {styles.ClickHere}>click here</Text> 
            </TouchableOpacity>
        </View>
        
        </ImageBackground>
    </View>
    
  )
}

export default LoginScreen

const styles = StyleSheet.create({
    text:{
        color:'white',
        textAlign:'center',
        fontSize:70,
        fontWeight:'500',
        marginTop:130
        
    },
    container:{
        flex:1,
    },
    signInText:{
        color:'white',
        textAlign:'center',
        fontSize:20,
        marginTop:10,
        fontWeight:'400',
        marginBottom:60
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
        height:50,
        overflow:"hidden",
        
        
    },
    InputText:{
        flex:1,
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
        fontSize:18,
        fontWeight:'500'
    },
    loginButton:{
        flexDirection:'row',
        marginRight:30,
        alignSelf:'flex-end',
        marginTop:90,
        alignItems:'center',
        padding:10,
    },
    loginText:{
        color:'black',
        fontSize:30,
        fontWeight:'bold',
    },
    loginIcon:{
        marginLeft:15,
        borderWidth:1,
        borderColor:'grey',
        padding:7,
        borderRadius:15,
        backgroundColor:'white'
    },
    RegisterContainer:{
        flexDirection:'row',
        justifyContent:'center',
        marginTop:130,
        gap:5
    },
    RegisterText:{
        color:'white',
        fontSize:16
    },
    ClickHere:{
        color:'#f49c69ff',
        fontSize:16,
        borderBottomWidth:1,
        borderBottomColor:'#f49c69ff'
    }

})