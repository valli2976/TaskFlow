import { useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { logout } from '../services/authService';
import { useTaskStore } from '../store/taskStore';

export default function HomeScreen() {
  const { tasks, load, clear } = useTaskStore();
  useFocusEffect(useCallback(() => {
    AsyncStorage.getItem('access_token').then(token => token ? load() : router.replace('/login'));
  }, [load]));
  async function signOut() {
    await logout();
    clear();
    router.replace('/login');
  }
  const done = tasks.filter(t => t.completed).length;
  return <View style={s.container}>
    <Text style={s.eyebrow}>YOUR PRODUCTIVITY SPACE</Text>
    <Text style={s.title}>Make today count.</Text>
    <Text style={s.sub}>Plan clearly. Focus deeply. Finish strong.</Text>
    <View style={s.stats}>
      <View style={s.stat}><Text style={s.number}>{tasks.length}</Text><Text style={s.label}>Total</Text></View>
      <View style={s.stat}><Text style={s.number}>{tasks.length-done}</Text><Text style={s.label}>Pending</Text></View>
      <View style={s.stat}><Text style={s.number}>{done}</Text><Text style={s.label}>Done</Text></View>
    </View>
    <Pressable style={s.primary} onPress={() => router.push('/tasks')}><Text style={s.primaryText}>View my tasks →</Text></Pressable>
    <Pressable style={s.secondary} onPress={() => router.push('/new-task')}><Text style={s.secondaryText}>＋ Create a task</Text></Pressable>
    <Pressable onPress={signOut}><Text style={s.link}>Log out</Text></Pressable>
  </View>;
}
const s = StyleSheet.create({
 container:{flex:1,padding:24,justifyContent:'center'},eyebrow:{color:'#5266d8',fontSize:11,fontWeight:'800',letterSpacing:2},
 title:{fontSize:34,fontWeight:'800',color:'#172033',marginTop:12},sub:{fontSize:15,color:'#667085',marginTop:8},
 stats:{flexDirection:'row',gap:10,marginVertical:28},stat:{flex:1,backgroundColor:'#fff',padding:18,borderRadius:16},
 number:{fontSize:25,fontWeight:'800',color:'#263b9b'},label:{color:'#667085',marginTop:4},
 primary:{backgroundColor:'#3949ab',padding:17,borderRadius:14,alignItems:'center'},primaryText:{color:'#fff',fontWeight:'700'},
 secondary:{backgroundColor:'#e8eaff',padding:16,borderRadius:14,alignItems:'center',marginTop:12},secondaryText:{color:'#29388d',fontWeight:'700'},
 link:{textAlign:'center',color:'#5266d8',marginTop:22,fontWeight:'600'}
});
