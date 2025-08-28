import {Dimensions, StyleSheet} from 'react-native';
import {Colors} from '../../constants';
import adjust from '../../utils/helpers/typography';
import {IS_IOS} from '../../constants/const';

const {width, height} = Dimensions.get('screen');
export default StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    height: height,
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  labelRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 34,
    justifyContent: 'center',
    position: 'absolute',
    top: IS_IOS ? 56 : 26,
    left: 26,
  },
  labelWrapper: {
    width: width * 0.85,
    alignItems: 'center',
  },
  backIcon: {
    position: 'absolute',
    left: 0,
    padding: 10,
    zIndex: 99,
  },
  label: {
    fontSize: 24,
    lineHeight: 28,
    fontFamily: 'Montserrat-Bold',
    color: Colors.WHITE,
    textAlign: 'center',
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.DIVIDER,
    width: width * 0.5,
    marginTop: 6,
  },
  modal: {
    justifyContent: 'center',
    padding: 15,
    borderBottomRightRadius: 15,
    borderTopRightRadius: 15,
    backgroundColor: Colors.WHITE,
    alignItems: 'center',
    width: width * 0.8,
    marginBottom: 34,
  },
  errMsg: {
    fontSize: adjust(12),
    lineHeight: adjust(16),
    fontFamily: 'Montserrat-Medium',
    color: '#FF4747B2',
    textAlign: 'center',
    width: width * 0.7,
    marginBottom: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: width * 0.5,
    height: 17,
  },
  changePsw: {
    // fontSize: adjust(16),
    // lineHeight: adjust(20),
    fontSize: 13,
    lineHeight: 17,
    fontFamily: 'Montserrat-SemiBold',
    color: Colors.GREY_70,
    marginLeft: 5,
  },
});
