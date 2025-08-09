import { StatusBar } from 'expo-status-bar';
import { Button, Dimensions, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Colors } from 'react-native/Libraries/NewAppScreen';

export default function App() {
  const {width,height}=Dimensions.get("window")
  return (
   
    <View style={styles.container}>
      <Text style={{color:"#007aff"}}>Open up App.tsx to start working on your app!</Text>
      <Text >Open up App.tsx to start working on your app!</Text>
      <Text style={{color:"#007aff"}}>Open up App.tsx to start working on your app!</Text>
      <Text>Ekran  Genişliği: {Math.round(width)} px</Text>
      <Text>Ekran  Yüksekliği: {Math.round(height)} px</Text>

     <Text>Ekran  Genişliği: {Math.round(width)} px</Text>
    

     
      <StatusBar style="auto" />

      <Button title='Click me' color={"#007aff"} />
      <Button title='Click me' color={"#007aff"} />
      <Button title='Click me' color={"#007aff"} />

    <TouchableOpacity style={{backgroundColor:"#007aff",padding:10,borderRadius:5}}
    >
      <Text style={{color:"white",textAlign:"center"}}>Click me</Text>
    </TouchableOpacity>
   


   
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{
    color:"#007aff",

    fontSize:20,
    fontWeight:"bold",
    textAlign:"center",
  }
});
