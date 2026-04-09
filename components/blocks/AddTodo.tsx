import { Text, View } from 'react-native';
import React, { Component, useState } from 'react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { useTodoStore } from '../../store/todoStore';


export default function AddTodo() {
  const [todo, setTodo] = useState('');
  const [open, setOpen] = useState(false);
  const { addTodo } = useTodoStore();

  const handleAddTodo = () => {
    addTodo(todo);
    setTodo('');
    setOpen(false);
  };

  return (
    <View className="flex items-center justify-center">
      <View className="flex-row gap-2">
        <Dialog open={open}>
          <DialogTrigger asChild>
            <Button variant={'outline'} onPress={() => setOpen(true)}>
              <Text className='dark:text-zinc-50'>Create Todo</Text>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className='dark:text-zinc-50'>Create a todo</DialogTitle>
            </DialogHeader>
            <DialogDescription className='dark:text-zinc-50'>Use the form below to add your todo.</DialogDescription>
            <View className="flex-col gap-3">
              <Label htmlFor="todo" nativeID="todo" className='dark:text-zinc-50'>
                Enter Todo
              </Label>
              <Input
                id="todo"
                nativeID="todo"
                keyboardType="default"
                placeholder="eat breakfast..."
                onChangeText={setTodo}
                value={todo}
                className='dark:text-zinc-50'
              />
            </View>
            <View className="w-full flex-row gap-4">
              <Button variant={'outline'} className="grow" onPress={handleAddTodo}>
                <Text className='dark:text-zinc-50'>Add</Text>
              </Button>
              <DialogClose asChild>
                <Button variant={'outline'} className="grow">
                  <Text className='dark:text-zinc-50'>Cancel</Text>
                </Button>
              </DialogClose>
            </View>
          </DialogContent>
        </Dialog>
      </View>
    </View>
  );
}
