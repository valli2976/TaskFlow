import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import { errorMessage } from '../utils/validation';
import { login } from '../services/authService';

export default function LoginScreen() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [busy,setBusy]=useState(false);
  async function submit() {
    if (!email.trim() || !password) return Alert.alert('Missing details','Enter your email and password.');
    setBusy(true);
    try { await login(email.trim(),password); router.replace('/'); }
    catch (e:any) { Alert.alert('Sign in failed',errorMessage(e, 'Check the API connection and credentials.')); }
    finally { setBusy(false); }
  }
  return <View style={s.wrap}><Text style={s.title}>Welcome back</Text><Text style={s.sub}>Sign in to manage your tasks.</Text>
    <TextInput style={s.input} placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail}/>
    <TextInput style={s.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword}/>
    <Pressable style={s.btn} onPress={submit} disabled={busy}><Text style={s.btnText}>{busy?'Signing in…':'Sign in'}</Text></Pressable>
    <Pressable onPress={()=>router.push('/register')}><Text style={s.note}>New here? Create account</Text></Pressable>
  </View>;
}
const s=StyleSheet.create({wrap:{flex:1,padding:24,justifyContent:'center'},title:{fontSize:30,fontWeight:'800',color:'#172033'},sub:{color:'#667085',marginVertical:10,marginBottom:24},input:{backgroundColor:'#fff',padding:16,borderRadius:12,marginBottom:12},btn:{backgroundColor:'#3949ab',padding:17,borderRadius:12,alignItems:'center'},btnText:{color:'#fff',fontWeight:'700'},note:{color:'#5266d8',marginTop:20,textAlign:'center',fontWeight:'600'}});
