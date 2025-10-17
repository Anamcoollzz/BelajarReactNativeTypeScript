import { Alert } from 'react-native';

export const AlertError = (msg: string) => {
  Alert.alert('Error', msg);
};

export const AlertSuccess = (msg: string, isEn = false) => {
  Alert.alert(isEn ? 'Success' : 'Sukses', msg);
};
