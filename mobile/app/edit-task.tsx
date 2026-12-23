import { useLocalSearchParams, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { useTaskStore } from '../store/taskStore';
import { api } from '../services/api';
import { errorMessage, isValidDate } from '../utils/validation';
import { TaskPriority } from '../types';

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{id:string}>();
  const task = useTaskStore(s=>s.tasks.find(t=>String(t.id)===String(id)));
  const [title,setTitle]=useState(task?.title || '');
  const [description,setDescription]=useState(task?.description || '');
  const [priority,setPriority]=useState<TaskPriority>(task?.priority || 'medium');
  const [dueDate,setDueDate]=useState(task?.due_date || '');
  const [busy,setBusy]=useState(false);
  useEffect(()=>{if(task){setTitle(task.title);setDescription(task.description);setPriority(task.priority);setDueDate(task.due_date||'');}},[task]);
  async function save() {
    if (!title.trim()) return Alert.alert('Title required','Enter a task title.');
    if (!isValidDate(dueDate.trim())) return Alert.alert('Check the date','Use YYYY-MM-DD, for example 2026-12-31.');
    setBusy(true);
    try { await api.patch(`/tasks/${id}`,{title:title.trim(),description:description.trim(),priority,due_date:dueDate.trim()||null}); await useTaskStore.getState().load(); router.back(); }
    catch(e:any) { Alert.alert('Update failed',errorMessage(e, 'Could not update task.')); }
    finally {setBusy(false);}
  }
  return <View style={s.wrap}><Text style={s.heading}>Edit task</Text>
    <TextInput style={s.input} value={title} onChangeText={setTitle} placeholder="Task title"/>
    <TextInput style={[s.input,s.multi]} value={description} onChangeText={setDescription} placeholder="Description" multiline/>
    <TextInput style={s.input} value={dueDate||''} onChangeText={setDueDate} placeholder="Due date (YYYY-MM-DD)"/>
    <Text style={s.label}>Priority</Text><View style={s.row}>{(['low','medium','high'] as TaskPriority[]).map(p=><Pressable key={p} onPress={()=>setPriority(p)} style={[s.chip,priority===p&&s.selected]}><Text style={priority===p?s.white:s.dark}>{p}</Text></Pressable>)}</View>
    <Pressable style={s.btn} onPress={save} disabled={busy}><Text style={s.white}>{busy?'Saving…':'Save changes'}</Text></Pressable>
  </View>;
}
const s=StyleSheet.create({wrap:{flex:1,padding:22},heading:{fontSize:27,fontWeight:'800',marginBottom:22,color:'#172033'},input:{backgroundColor:'#fff',padding:16,borderRadius:12,marginBottom:14},multi:{height:100,textAlignVertical:'top'},label:{fontWeight:'700',marginBottom:10},row:{flexDirection:'row',gap:10,marginBottom:24},chip:{padding:12,borderRadius:20,backgroundColor:'#fff'},selected:{backgroundColor:'#3949ab'},white:{color:'#fff',fontWeight:'700'},dark:{color:'#344054'},btn:{backgroundColor:'#3949ab',padding:17,borderRadius:12,alignItems:'center'}});
