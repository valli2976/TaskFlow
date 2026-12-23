import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import { useTaskStore } from '../store/taskStore';
import { errorMessage, isValidDate } from '../utils/validation';
import { TaskPriority } from '../types';

export default function NewTaskScreen() {
  const [title,setTitle]=useState(''); const [description,setDescription]=useState('');
  const [priority,setPriority]=useState<TaskPriority>('medium'); const [busy,setBusy]=useState(false);
  const [dueDate,setDueDate]=useState('');
  const add=useTaskStore(s=>s.add);
  async function save() {
    if (!title.trim()) return Alert.alert('Task title required','Enter a title before saving.');
    if (!isValidDate(dueDate.trim())) return Alert.alert('Check the date','Use YYYY-MM-DD, for example 2026-12-31.');
    setBusy(true);
    try { await add(title.trim(),description.trim(),priority,dueDate.trim()||null); router.back(); }
    catch(e:any) { Alert.alert('Could not save task',errorMessage(e, 'Check that the backend is running.')); }
    finally { setBusy(false); }
  }
  return <View style={s.wrap}><Text style={s.heading}>Create a task</Text>
    <TextInput style={s.input} placeholder="What needs to get done?" value={title} onChangeText={setTitle}/>
    <TextInput style={[s.input,s.multi]} placeholder="Add details (optional)" multiline value={description} onChangeText={setDescription}/>
    <TextInput style={s.input} placeholder="Due date, YYYY-MM-DD (optional)" value={dueDate} onChangeText={setDueDate}/>
    <Text style={s.label}>Priority</Text><View style={s.row}>{(['low','medium','high'] as TaskPriority[]).map(p=><Pressable key={p} onPress={()=>setPriority(p)} style={[s.chip,priority===p&&s.selected]}><Text style={[s.chipText,priority===p&&s.selectedText]}>{p}</Text></Pressable>)}</View>
    <Pressable style={s.btn} onPress={save} disabled={busy}><Text style={s.btnText}>{busy?'Saving…':'Save task'}</Text></Pressable>
  </View>;
}
const s=StyleSheet.create({wrap:{flex:1,padding:22},heading:{fontSize:27,fontWeight:'800',color:'#172033',marginBottom:22},input:{backgroundColor:'#fff',padding:16,borderRadius:12,marginBottom:14},multi:{height:110,textAlignVertical:'top'},label:{fontWeight:'700',color:'#344054',marginBottom:10},row:{flexDirection:'row',gap:10,marginBottom:24},chip:{paddingVertical:10,paddingHorizontal:18,borderRadius:20,backgroundColor:'#fff'},selected:{backgroundColor:'#3949ab'},chipText:{color:'#344054',textTransform:'capitalize'},selectedText:{color:'#fff'},btn:{backgroundColor:'#3949ab',padding:17,borderRadius:12,alignItems:'center'},btnText:{color:'#fff',fontWeight:'700'}});
