import { StyleSheet, Dimensions } from 'react-native';
import { Colors } from '../../constants/colors';


const { width } = Dimensions.get('screen');

export default StyleSheet.create({
  inputContainer: {  
    width: width * 0.8,
    marginBottom: 22,
  },
  numberInput: {
    color: Colors.INPUT_TEXT_80,
    fontFamily: 'Montserrat-Regular',
    fontSize: 20,
    lineHeight: 24,
    width: '100%',
    height: 47,
    textAlign: 'left',
    backgroundColor: Colors.INPUT_BG,
    borderRadius: 15,
    padding: 11,
  },
  textInput: {
    color: Colors.INPUT_TEXT_80,
    fontFamily: 'Montserrat-Regular',
    fontSize: 20,
    lineHeight: 24,
    width: '100%',
    height: 47,
    textAlign: 'left',
    backgroundColor: Colors.INPUT_BG,
    borderRadius: 15,
    padding: 11,
    
  }
});


