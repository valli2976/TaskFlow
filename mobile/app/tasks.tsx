import { useEffect, useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, FlatList, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { useTaskStore } from '../store/taskStore';
import { Task } from '../types';
import { FILTERS, TaskFilter, filterTasks } from '../utils/filters';

function TaskRow({
  item,
  onToggle,
  onDelete,
}: {
  item: Task;
  onToggle: () => void;
  onDelete: () => void;
}) {
  return (
    <View style={s.card}>
      <View style={{ flex: 1 }}>
        <Text style={[s.taskTitle, item.completed && s.done]}>
          {item.title}
        </Text>

        {!!item.description && (
          <Text style={s.desc}>{item.description}</Text>
        )}

        <Text style={s.meta}>
          {item.priority.toUpperCase()} ·
          {item.completed ? ' COMPLETED' : ' PENDING'}
          {item.due_date ? ` · DUE ${item.due_date}` : ''}
        </Text>

        <Pressable onPress={onToggle} style={{ marginTop: 12 }}>
          <Text style={s.edit}>
            {item.completed ? 'Mark Pending' : 'Mark Done'}
          </Text>
        </Pressable>
      </View>

      <Pressable
        onPress={() =>
          router.push({
            pathname: '/edit-task',
            params: { id: String(item.id) },
          })
        }
      >
        <Text style={s.edit}>Edit</Text>
      </Pressable>

      <Pressable
        onPress={() =>
          Alert.alert('Delete task?', item.title, [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive', onPress: onDelete },
          ])
        }
      >
        <Text style={s.delete}>Delete</Text>
      </Pressable>
    </View>
  );
}
export default function TasksScreen() {
  const {tasks,load,toggle,remove,loading,error}=useTaskStore(); const [query,setQuery]=useState('');
  const [filter,setFilter]=useState<TaskFilter>('all');
  useEffect(()=>{load();},[]);
  const filtered=useMemo(()=>filterTasks(tasks,query,filter),[tasks,query,filter]);
  return <View style={s.wrap}>
    <TextInput style={s.search} placeholder="Search tasks…" value={query} onChangeText={setQuery}/>
    <View style={s.filters}>{FILTERS.map(f=><Pressable key={f} onPress={()=>setFilter(f)} style={[s.chip,filter===f&&s.chipOn]}><Text style={filter===f?s.chipTextOn:s.chipText}>{f[0].toUpperCase()+f.slice(1)}</Text></Pressable>)}</View>
    <Pressable style={s.add} onPress={()=>router.push('/new-task')}><Text style={s.addText}>＋ Add task</Text></Pressable>
    {loading&&tasks.length===0&&<ActivityIndicator color="#3949ab"/>}
    {!!error&&<Text style={s.error}>{error}</Text>}
    <FlatList data={filtered} refreshing={loading} onRefresh={load} keyExtractor={i=>String(i.id)} renderItem={({item})=><TaskRow item={item} onToggle={()=>toggle(item).catch(()=>Alert.alert('Error','Could not update task'))} onDelete={()=>remove(item.id).catch(()=>Alert.alert('Error','Could not delete task'))}/>} ListEmptyComponent={loading?null:<Text style={s.muted}>{tasks.length?'No tasks match your search or filter.':'No tasks yet. Add your first task.'}</Text>}/>
  </View>;
}
const s=StyleSheet.create({wrap:{flex:1,padding:18},search:{backgroundColor:'#fff',padding:14,borderRadius:12,marginBottom:12},add:{backgroundColor:'#3949ab',padding:14,borderRadius:12,alignItems:'center',marginBottom:14},addText:{color:'#fff',fontWeight:'700'},card:{backgroundColor:'#fff',padding:16,borderRadius:14,marginBottom:10,flexDirection:'row',alignItems:'center',gap:12},taskTitle:{fontWeight:'700',fontSize:16,color:'#172033'},done:{textDecorationLine:'line-through',color:'#98a2b3'},desc:{color:'#667085',marginTop:4},meta:{fontSize:10,color:'#5266d8',fontWeight:'800',marginTop:8},delete:{color:'#d04444',fontWeight:'700'},muted:{color:'#667085',textAlign:'center',marginTop:30},error:{color:'#d04444',marginBottom:10},edit:{color:'#3949ab',fontWeight:'700'},filters:{flexDirection:'row',gap:8,marginBottom:12},chip:{paddingVertical:8,paddingHorizontal:14,borderRadius:20,backgroundColor:'#fff'},chipOn:{backgroundColor:'#3949ab'},chipText:{color:'#344054'},chipTextOn:{color:'#fff',fontWeight:'700'}});
