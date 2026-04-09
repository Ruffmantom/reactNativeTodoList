import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Label } from '@/components/ui/label';
import { Stack } from 'expo-router';
import { MoonStarIcon, StarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { ScrollView, View } from 'react-native';
import AppLayout from '@/components/layout/AppLayout';
import { useTodoStore } from '@/store/todoStore';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import Ionicons from '@expo/vector-icons/Ionicons';
import TodoCard from '@/components/blocks/TodoCard';

const LOGO = {
  light: require('@/assets/images/react-native-reusables-light.png'),
  dark: require('@/assets/images/react-native-reusables-dark.png'),
};

const SCREEN_OPTIONS = {
  title: 'Todo List',
  headerTransparent: true,
  headerRight: () => <ThemeToggle />,
};

export default function Screen() {
  const { todos } = useTodoStore();

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      {/* main Screen container */}
      <AppLayout>
        <ScrollView>
          <View className="flex-col gap-4 py-4">
            {todos.length >= 1 &&
              todos.map((t) => (
                <TodoCard key={t.id} todoData={t}/>
              ))}
          </View>
        </ScrollView>
      </AppLayout>
    </>
  );
}

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <Button
      onPressIn={toggleColorScheme}
      size="icon"
      variant="ghost"
      className="ios:size-9 rounded-full web:mx-4">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5" />
    </Button>
  );
}
