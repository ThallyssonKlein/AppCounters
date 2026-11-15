import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {ROUTES} from '@navigation/routes';

export type RootStackParamList = {
  [ROUTES.home]: undefined;
  [ROUTES.settings]: undefined;
};

export type HomeScreenProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.home
>;

export type SettingsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.settings
>;
