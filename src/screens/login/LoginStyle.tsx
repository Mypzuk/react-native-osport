import { Dimensions, StyleSheet } from 'react-native';
import { Colors } from "../../constants/colors"



const { width, height } = Dimensions.get('screen')
export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: "center",
    backgroundColor: Colors.WHITE,
  },
  
  content: {
    height: height * 0.9,
    marginBottom: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },

  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.DIVIDER,
    width: width * 0.5,
    marginBottom: 15,
    marginTop: 20
  },

  title: {
    fontSize: 20,
    color: Colors.INPUT_TITLE,
    fontFamily: 'Montserrat-Bold',
    marginBottom: 15
  },
  
  agreement: {
    padding: 12,
    position: 'absolute',
    alignSelf: 'center',
    marginTop: 16
  },
  
  agreementTitle: {
    fontSize: 14,
    lineHeight: 18,
    color: Colors.GREY_70,
    fontFamily: "Montserrat-Bold"
  }
});