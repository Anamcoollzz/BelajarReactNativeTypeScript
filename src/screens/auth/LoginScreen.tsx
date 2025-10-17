import { StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import MyTextInput from '../../components/forms/MyTextInput';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { StringNull } from '../../constants/Types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState<StringNull>(null);
  const [password, setPassword] = useState<StringNull>(null);

  return (
    <View>
      <MyTextInput onChangeText={setEmail} label={'Email'} />
      <MyTextInput onChangeText={setPassword} />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({});
