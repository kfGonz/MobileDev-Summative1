import { Image } from 'expo-image';
import { useState } from 'react';
import { ImageBackground, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import background from '../../assets/images/KanLiu.png';
import profilePic from '../../assets/images/ProfilePic.jpg';

export default function App() {
  
  const [name, setName] = useState('');
  const [count, setCount] = useState(0);

 
  const getMessage = () => {
    if (count > 5)   return ' Sheesh calm down bro...';
    if (count < 0)   return ' We going down cuh...';
    if (count === 0) return ' Press + or - to start counting.';
    return `${name || 'Friend'}, You tapped ${count} times!`;
  };

  return (
    <ImageBackground source={background} style={s.screen} resizeMode="cover">
      <View style={s.overlay}>
        <ScrollView contentContainerStyle={s.scroll}>

        
          <Image source={profilePic} style={s.photo} />

          
          {/* <Text style={s.name}>Kirk Francis Gonzalez</Text> */}
          {/* <Text style={s.bio}>MMA Student · A301</Text> */}

          
          <TextInput
            style={s.input}
            placeholder="Enter your name..."
            placeholderTextColor="#aaa"
            value={name}
            onChangeText={setName}
          />

          
          {name.length > 0 && (
            <Text style={s.greeting}>Hello, {name}! </Text>
          )}

          
          <Text style={s.countNum}>{count}</Text>

         
          <Text style={s.message}>{getMessage()}</Text>

          
          <View style={s.btnRow}>
            <TouchableOpacity style={s.btn} onPress={() => setCount(count + 1)}>
              <Text style={s.btnText}>+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.btn} onPress={() => setCount(count - 1)}>
              <Text style={s.btnText}>−</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[s.btn, s.resetBtn]} onPress={() => setCount(0)}>
              <Text style={s.btnText}>Reset</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const s = StyleSheet.create({
  screen:   { flex: 1, width: '100%', height: '100%' },
  overlay:  { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
  scroll: { alignItems: 'center', padding: 24, flexGrow: 1, justifyContent: 'center' },
  photo:    { width: 120, height: 120, borderRadius: 60, marginBottom: 12 },
  name:     { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  bio:      { fontSize: 14, color: '#ddd', marginBottom: 20 },
  input:    { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, width: '80%', color: '#fff', marginBottom: 12, fontSize: 16 },
  greeting: { fontSize: 18, color: '#7ee8a2', marginBottom: 12 },
  countNum: { fontSize: 72, fontWeight: 'bold', color: '#fff' },
  message:  { fontSize: 16, color: '#ddd', marginBottom: 16 },
  btnRow:   { flexDirection: 'row', gap: 10 },
  btn:      { backgroundColor: '#4a90e2', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 20 },
  resetBtn: { backgroundColor: '#e24a4a' },
  btnText:  { color: '#fff', fontSize: 20, fontWeight: 'bold' },
});