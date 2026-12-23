import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import { errorMessage } from '../utils/validation';
import { register, login } from '../services/authService';

export default function RegisterScreen() {
  const [name,setName]=useState(''); const [email,setEmail]=useState('');
  const [password,setPassword]=useState(''); const [busy,setBusy]=useState(false);
  async function submit() {
    if (!email.trim() || password.length < 8) return Alert.alert('Check details','Enter an email and password of at least 8 characters.');
    setBusy(true);
    try { await register(email.trim(),password,name.trim()); await login(email.trim(),password); router.replace('/'); }
    catch(e:any) { Alert.alert('Registration failed',errorMessage(e, 'Enter a valid email and try again.')); }
    finally { setBusy(false); }
  }
  return <View style={s.wrap}><Text style={s.title}>Create your account</Text>
    <TextInput style={s.input} placeholder="Full name" value={name} onChangeText={setName}/>
    <TextInput style={s.input} placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail}/>
    <TextInput style={s.input} placeholder="Password (8+ characters)" secureTextEntry value={password} onChangeText={setPassword}/>
    <Pressable style={s.btn} onPress={submit} disabled={busy}><Text style={s.white}>{busy?'Creating…':'Create account'}</Text></Pressable>
    <Pressable onPress={()=>router.replace('/login')}><Text style={s.link}>Already registered? Sign in</Text></Pressable>
  </View>;
}
const s=StyleSheet.create({wrap:{flex:1,padding:24,justifyContent:'center'},title:{fontSize:28,fontWeight:'800',marginBottom:22,color:'#172033'},input:{backgroundColor:'#fff',padding:16,borderRadius:12,marginBottom:12},btn:{backgroundColor:'#3949ab',padding:17,borderRadius:12,alignItems:'center'},white:{color:'#fff',fontWeight:'700'},link:{textAlign:'center',color:'#5266d8',marginTop:20}});
