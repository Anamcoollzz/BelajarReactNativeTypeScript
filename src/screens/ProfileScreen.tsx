import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text } from 'react-native';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;
const ProfileScreen: React.FC<Props> = ({ navigation, route }) => {
  return <Text>This is {route.params.name}'s profile</Text>;
};

export default ProfileScreen;
