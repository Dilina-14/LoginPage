import { StyleSheet, Text, View} from 'react-native'
import React from 'react'



const HomeScreen = () => {

  return (
    <View style = {styles.container}>   

        <Text style ={styles.text}>
            Sup bro    
        </Text>        
    
    </View>
  )
}

export default HomeScreen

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
        
    }
    
})