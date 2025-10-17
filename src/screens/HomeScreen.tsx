import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Button } from 'react-native';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return <Button title="Go to Jane's profile" onPress={() => navigation.navigate('Profile', { name: 'Jane' })} />;
};

export default HomeScreen;
