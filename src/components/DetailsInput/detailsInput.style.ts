import { Dimensions, StyleSheet } from 'react-native';
import { Colors } from '../../../constants';

const { width } = Dimensions.get('screen');
export default StyleSheet.create({
  inputContainer: {
    width: width * 0.8,
    marginBottom: 20,
    alignItems: 'center'
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    width: width * 0.5,
    marginBottom: 8,
  },
  title: {
    color: Colors.BUTTON_BG,
    fontSize: 24,
    lineHeight: 28,
    fontFamily: 'Montserrat-SemiBold',
    marginRight: 5,
    textAlign: 'left',
  },
  image: {
    height: 17,
    width: 17,
    objectFit: 'contain'
  },
  input: {
    color: Colors.INPUT_TEXT_80,
    fontSize: 20,
    minWidth: width * 0.5,
    maxWidth: width * 0.5,
    lineHeight: 24,
    fontFamily: 'Montserrat-Regular',
    height: 47,
    textAlign: 'center',
    backgroundColor: Colors.INPUT_BG,
    borderRadius: 15,
    padding: 11,
  }
});
