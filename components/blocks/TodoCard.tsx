import { View, Text, Platform } from 'react-native';
import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Button } from '../ui/button';
import { useTodoStore } from '@/store/todoStore';
import Feather from '@expo/vector-icons/Feather';
interface TodoInterface {
  todo: string;
  id: string;
  completed: boolean;
}

interface TodoCardInterface {
  todoData: TodoInterface;
}

export default function TodoCard({ todoData }: TodoCardInterface) {
  const { toggleTodo, removeTodo } = useTodoStore();

  return (
    <Card>
      <CardContent>
        <Label onPress={() => toggleTodo(todoData.id)} htmlFor={todoData.id}>
          <View className="flex-row items-center justify-between">
            <View className="grow flex-row items-center gap-4">
              <Checkbox
                id={todoData.id}
                checked={todoData.completed}
                onCheckedChange={() => toggleTodo(todoData.id)}
                checkedClassName="border-blue-600 bg-blue-600 dark:border-blue-700"
                indicatorClassName="bg-blue-600 dark:bg-blue-700"
                iconClassName="text-white"
                className="h-6 w-6"
              />
              <View className="">
                <Text className="font-medium leading-none dark:text-zinc-50">{todoData.todo}</Text>
              </View>
            </View>
            <Button onPress={() => removeTodo(todoData.id)} variant={'link'} className=''>
              <Feather name="delete" size={20} color={'black'}/>
            </Button>
          </View>
        </Label>
      </CardContent>
    </Card>
  );
}
