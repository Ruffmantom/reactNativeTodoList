import { Text, View } from 'react-native'
import React, { Component } from 'react'
import AddTodo from './AddTodo'

export default class Footer extends Component {
  render() {
    return (
      <View className=' pb-10 pt-4'>
        <AddTodo/>
      </View>
    )
  }
}