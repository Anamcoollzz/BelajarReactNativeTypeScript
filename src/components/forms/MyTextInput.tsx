import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import React from 'react';

type Props = TextInputProps & {
  label?: string;
};
const MyTextInput: React.FC<Props> = (props) => {
  return (
    <View>
      {props.label && <Text>{props.label}</Text>}
      <View style={styles.containerInput}>
        <TextInput style={styles.input} {...props} />
      </View>
    </View>
  );
};

export default MyTextInput;

const styles = StyleSheet.create({
  containerInput: { borderWidth: 1, borderColor: 'black' },
  input: { padding: 5 },
});
