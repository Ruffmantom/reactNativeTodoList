import { Text, View } from 'react-native';
import React, { Component, ReactNode } from 'react';
import Footer from '../blocks/Footer';
import TodoListHeader from '../blocks/TodoListHeader';

type AppLayoutProps = {
  children?: ReactNode;
};

export default class AppLayout extends Component<AppLayoutProps> {
  render() {
    return (
      <View className="h-full w-full pt-28 px-4">
        <TodoListHeader/>
        <View className="h-10 grow">{this.props.children}</View>
        <Footer />
      </View>
    );
  }
}
