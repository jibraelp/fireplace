import { Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { assertCanStartDirectMessage, DmAccessError } from '../services/dmAccess';
import { RootStackParamList } from '../navigation/types';

export async function navigateToPrivateChat(
  navigation: NativeStackNavigationProp<RootStackParamList>,
  senderUid: string,
  recipientUid: string,
  recipientUsername: string
): Promise<void> {
  try {
    await assertCanStartDirectMessage(senderUid, recipientUid);
    navigation.navigate('PrivateChat', {
      chatId: '',
      otherUserId: recipientUid,
      otherUsername: recipientUsername,
    });
  } catch (err) {
    const message =
      err instanceof DmAccessError ? err.message : 'could not start conversation.';
    Alert.alert('cannot message', message);
  }
}
