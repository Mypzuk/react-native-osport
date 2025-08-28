import { Dimensions, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import adjust from '../../../utils/helpers/typography';

const { width } = Dimensions.get('screen');
export default StyleSheet.create({
  inputContainer: {
    width: width * 0.8,
    marginBottom: 22
  },
  title: {
    color: Colors.INPUT_TITLE,
    fontSize: adjust(20),
    fontFamily: 'Montserrat-Bold',
    lineHeight: adjust(24),
    marginBottom: 10,
  },
  input: {
    color: Colors.INPUT_TEXT_80,
    fontSize: adjust(14),
    lineHeight: adjust(18),
    width: '100%',
    height: 47,
    textAlign: 'left',
    backgroundColor: Colors.INPUT_BG,
    borderRadius: 15,
    padding: 11,
  },
  errInput: {
    color: '#FFA8A8',
    fontSize: adjust(14),
    lineHeight: adjust(18),
    width: '100%',
    height: 47,
    textAlign: 'left',
    backgroundColor: Colors.INPUT_BG,
    borderColor: '#FFA8A8',
    borderRadius: 15,
    padding: 11,
  }
});
