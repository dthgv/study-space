import { Text, View, Pressable, ImageBackground } from "react-native";
import Container from './container.jsx'
import FriendList from './friendList.jsx';
import { Link, router } from "expo-router";
import styles from "./styleSheet.ts";

export default function Index() {
  const logout = () => {
    router.replace('/login')
  }
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    > 
      <FriendList />
      <Link href='/stopwatchDisplay' push style={styles.stopwatchLink}>
        <ImageBackground 
          source={require('../assets/images/Clock.png')} 
          style={{
            width: '100%',
            height: '100%',
            resizeMode: 'contain',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#4CAF50',
          }}
          imageStyle={{
            opacity: 0.3
          }}
        >
          <Text style={{
            fontWeight: "bold",
            fontSize: 30,
            color: 'white',
          }}>
            Timer
          </Text>
        </ImageBackground>
      </Link>
      <Link href={'/statDisplay'} push style={styles.statLink}>
      <ImageBackground 
          source={require('../assets/images/Graph.png')} 
          style={{
            width: '100%',
            height: '100%',
            resizeMode: 'contain',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#f4c128ff',
          }}
          imageStyle={{
            opacity: 0.3
          }}
        >
          <Text style={{
            fontWeight: "bold",
            fontSize: 30,
            color: 'white',
          }}>
            Statistics
          </Text>
        </ImageBackground></Link>
        <Pressable onPress={logout} 
          style={{
          position: 'absolute',
          bottom: 40,
          right: 20,
          backgroundColor: '#ff4444',
          padding: 10,
          borderRadius: 5,
        }}>Logout button</Pressable>
    </View>
  );  
}
