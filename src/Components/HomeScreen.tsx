import { StyleSheet, Text, View,TouchableOpacity, Image} from 'react-native'
import React from 'react'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import { useNavigation } from '@react-navigation/native';


const LoginScreen = () => {

    const navigation = useNavigation();
        const Logout = () => {
            navigation.navigate("Login" as never);
        }

  return (
    <View style = {styles.container}>   

        <View style = {styles.Contentbox}>
            <Text style = {styles.text}>අයු බෝවන් මල්ලි</Text>    

        <Image source={require('../Assets/Ranja.jpeg')} style={styles.image}/>

        <TouchableOpacity onPress = {Logout} style = {styles.logOutButton}>
            <Text style = {styles.LogoutText}>Logout</Text>
            <SimpleLineIcons name="logout" size={24} color="black" />
        </TouchableOpacity>
        </View> 

        
    </View>

    
    
  )
}

export default LoginScreen

const styles = StyleSheet.create({
    text:{
        color:'black',
        textAlign:'center',
        fontSize:50,
        fontWeight:'bold',
        marginTop:100,
        borderColor:'black',

        
    },
    container:{
        flex:1,
        backgroundColor:"black"
    },
    logOutButton:{
        flexDirection:'row',
        marginRight:30,
        alignSelf:'flex-end',
        marginTop:130,
        alignItems:'center',
        padding:10,
        borderWidth:2,
        borderRadius:15,
        backgroundColor:'#ffffffff'
    },
    LogoutText:{
        fontSize:18,
        marginRight:10,
        fontWeight:'bold'
    },
    image:{
        width:300,
        height:300,
        alignSelf:'center',
        marginTop:70,
        borderWidth:5,
        borderColor:'black',
        borderRadius:150,
    },

    Contentbox:{
        marginTop:50,
        marginBottom:50,
        flex:1,
        backgroundColor:'#d0e3eaff',
        borderRadius:50,
        borderWidth:1,
        borderColor:'black',
        margin:20,
    }
})