import { Text, View } from 'react-native';
import React, { Component } from 'react';
import { useTodoStore } from '@/store/todoStore';
import { Progress } from '../ui/progress';

export default function TodoListHeader() {
  const { todos, getCompleteStatus } = useTodoStore();

  const getProgress = () => {
    let total:number = todos.length;
    let complete:number = getCompleteStatus();
    let percentage = complete / total * 100;
    console.log(`${total} ${ complete} Complete: ${percentage}`);
    if(complete === 0){
      return 0
    }else{
      return percentage ;
    }
  };
  return (
    <View className="flex-col gap-4">
      <Text className="text-md font-bold">
        Completed {getCompleteStatus()} of {todos.length} task(s)
      </Text>
      <View className='w-full'>

      <Progress value={getProgress()} />
      </View>
    </View>
  );
}
