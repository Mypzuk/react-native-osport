import { Dimensions, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors"


const { width, height } = Dimensions.get('screen')

export default StyleSheet.create({
  root: { 
    backgroundColor: Colors.WHITE,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  
  container: { 
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 200,
  },

  logoContainer: {
    alignItems: "center",
    justifyContent: "flex-start",
    paddingBottom: 70,
  },

  title: { 
    fontSize: 32,
    color: Colors.INPUT_TITLE,
    fontFamily: 'Montserrat-Bold',
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 16,
    fontFamily: "Montserrat-Regular",
    color: Colors.GREY_70,
    marginBottom: 20,
  },

  divider: {
    borderWidth: 1,
    borderColor: Colors.DIVIDER,
    width: width * 0.5,
    marginVertical: 28
  },

  codeFieldRoot: { marginTop: 20 },
  cell: {
    marginRight: 10,
    width: 50,
    height: 50,
    lineHeight: 48,
    fontSize: 24,
    borderWidth: 2,
    borderColor: Colors.INPUT_BG,
    textAlign: 'center',
    borderRadius: 8,
  },
  focusCell: {
    borderColor: Colors.GREY_60,
    fontFamily: 'Montserrat-Regular',
    fontSize: 2,
  },
  repeatCode: {
    fontFamily: "Montserrat-SemiBold",
    color: Colors.BLUE_80,
    marginTop: 10,
    fontSize: 16,
  },
});
