import { Platform, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

export default StyleSheet.create({
  button: {
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    })
  },
  image: {
    marginRight: 10
  },
  title: {
    fontSize: 20,
    lineHeight: 24,
    fontFamily: 'Montserrat-Medium',
    color: Colors.WHITE,
  },
});
