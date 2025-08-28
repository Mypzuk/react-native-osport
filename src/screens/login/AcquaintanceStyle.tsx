import { Dimensions, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";
import adjust from '../../../utils/helpers/typography';

const { width, height } = Dimensions.get('screen')

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    minHeight: height * 0.8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: height * 0.05
  },

  title: {
    fontSize: 40,
    fontFamily: "Montserrat-Bold",
    color: "#24376F",
    textAlign: "center",




  },

  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.DIVIDER,
    width: width * 0.5,
    marginVertical: 28
  }, 

   row: {
    display: 'flex',
    flexDirection: 'row',
    width: width * 0.8,
    height: 47,
    marginBottom: 22,
    backgroundColor: Colors.INPUT_BG,
    borderRadius: 15,
  }, 
   activeLeftButton: {
    width: width * 0.38,
    height: 47,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.BUTTON_BG,
    borderBottomLeftRadius: 15,
    borderTopLeftRadius: 15,
  },
  activeRightButton: {
    width: width * 0.4,
    height: 47,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.BUTTON_BG,
    borderBottomRightRadius: 15,
    borderTopRightRadius: 15,
  },
button: {
    width: width * 0.38,
    alignItems: 'center',
    justifyContent: 'center'
  },
  btnTitle: {
    fontSize: adjust(20),
    lineHeight: adjust(24),
    fontFamily: 'Montserrat-Medium',
    color: Colors.PLACEHOLDER_20,
    textAlign: 'center'
  },
  btnActiveTitle: {
    fontSize: adjust(20),
    lineHeight: adjust(24),
    fontFamily: 'Montserrat-Medium',
    color: Colors.WHITE,
    textAlign: 'center'
  },
  checkedRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: width * 0.8,
    marginBottom: 23,
  },
  textWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    maxWidth: width * 0.75,
  },
  termTitle: {
    fontSize: adjust(10),
    lineHeight: adjust(14),
    fontFamily: 'Montserrat-Regular',
    color: Colors.GREY_70,
    textAlign: 'left',
  },
  termLink: {
    textAlign: 'left',
    fontFamily: 'Montserrat-SemiBold',
    fontSize: adjust(10),
    lineHeight: adjust(14),
    color: Colors.GREY,
  },
  errMsg: {
    fontSize: adjust(12),
    lineHeight: adjust(16),
    fontFamily: 'Montserrat-Medium',
    color: '#FF4747B2',
    textAlign: 'center',
    width: width * 0.8,
    marginBottom: 5
  }
});



