import { Platform } from "react-native";

export const IS_IOS = Platform.OS === 'ios';
export const TOOLBAR_HEIGHT = 30;
export const EXTRA_HEIGHT = IS_IOS ? TOOLBAR_HEIGHT + 105 : 20;