import React from "react";
import { StyleSheet, Text, View,TouchableOpacity,StatusBar} from 'react-native'
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { useNavigation } from '@react-navigation/native';
import HomeScreen from "../Components/HomeScreen";
import ProfileScreen from "./DrawerComponents/Profile";
import SettingsScreen from "./DrawerComponents/Settings";
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';


const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props: any) => {
  const navigation = useNavigation<any>();

  const Logout = () => {
    navigation.replace("Login");
  };


  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.DrawerContent}>
      <View>
        <DrawerItemList {...props} />
      </View>

      <TouchableOpacity onPress={Logout} style={styles.logOutButton}>
        <Text style={styles.LogoutText}>Logout</Text>
        <SimpleLineIcons name="logout" size={24} color="black" />
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
};


const HomeIcon = ({ color, size }: { color: string; size: number }) => (
  <MaterialIcons name="home" color={color} size={size} />
);

const ProfileIcon = ({ color, size }: { color: string; size: number }) => (
  <MaterialIcons name="person" color={color} size={size} />
);

const SettingsIcon = ({ color, size }: { color: string; size: number }) => (
  <MaterialIcons name="settings" color={color} size={size} />
);

const renderCustomDrawer = (props: any) => <CustomDrawerContent {...props} />;


const DrawerNavigator = () => {

  return (
    <>
        <StatusBar barStyle="dark-content" />
        
        
        <Drawer.Navigator
        initialRouteName="Home"
        screenOptions={{headerShown: true, }}
        drawerContent={renderCustomDrawer}
        >
                <Drawer.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{drawerIcon: HomeIcon}}
            />

            <Drawer.Screen 
            name="Profile" 
            component={ProfileScreen} 
            options={{
                drawerIcon: ProfileIcon}}
            />

            <Drawer.Screen 
            name="Settings" 
            component={SettingsScreen} 
            options={{
                drawerIcon:SettingsIcon }}
            />
            
        

        </Drawer.Navigator>
    </>
  );
};

export default DrawerNavigator;

const styles = StyleSheet.create({
    logOutButton:{
        flexDirection:'row',
        marginRight:30,
        alignSelf:'flex-end',
        position:"absolute",
        bottom:90,
        alignItems:'center',
        padding:7,
        
        borderRadius:10,
        backgroundColor:'#ffffffff',
        elevation:5
    },
    LogoutText:{
        fontSize:18,
        marginRight:10,
        fontWeight:'bold'
    },
    DrawerContent:{
        flex: 1, 
        justifyContent: "space-between"
    },
    DrawerContainer:{
        flex:1,
        
    }
})