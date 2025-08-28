// import React, {useEffect, useState} from 'react';
// import {
//   Dimensions,
//   ImageBackground,
//   Text,
//   TouchableOpacity,
//   View,
//   Modal,
//   Keyboard,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import {BackIcon, LockIcon} from '../../../assets/icons/index';
// import DetailsInput from '../DetailsInput/DetailsInput';
// import {useModal} from '../../modalContext';
// import {Colors} from '../../constants/colors';
// import {useNavigation} from '@react-navigation/native';
// import {TScreenProps} from '../../services/types/navigation';
// import SecondButton from '../common/SecondButton/SecondButton.tsx';
// import {userApi} from '../../services/reducers/user/actions.ts';
// import {useAppSelector} from '../../../hooks/redux.ts';
// import {BlurView} from '@react-native-community/blur';
// import styles from './detailsModal.style.ts';
// import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
// import {EXTRA_HEIGHT} from '../../constants/const.ts';

// function DetailsModal() {
//   const navigation = useNavigation<TScreenProps>();
//   const {width} = Dimensions.get('screen');
//   const [putUserDimentions] = userApi.usePatchUserDimensionsMutation();
//   const [getUser, {data: user}] = userApi.useGetUserIdMutation();
//   const {isModalVisible, hideModal} = useModal();
//   const {user_id} = useAppSelector(state => state.user);
//   const [formData, setFormData] = useState<{
//     name: string;
//     last_name: string;
//     weight: string;
//     height: string;
//   }>({
//     name: '',
//     last_name: '',
//     weight: '',
//     height: '',
//   });
//   const [error, setError] = useState<string>('');

//   useEffect(() => {
//     if (user_id) {
//       getUser({user_id});
//     }
//   }, [user_id]);

//   useEffect(() => {
//     if (user) {
//       setFormData({
//         name: user.first_name || '',
//         last_name: user.last_name || '',
//         weight: user.weight || '',
//         height: user.height || '',
//       });
//     }
//   }, [user]);

//   const onProfileChangePsw = () => {
//     hideModal();
//     navigation.navigate('ProfileChangePsw');
//   };

//   const handleChange = (name: string, value: string) => {
//     setFormData({...formData, [name]: value});
//   };

//   const saveDimentions = async () => {
//     setError('');
//     const height = parseFloat(formData.height);
//     const weight = parseFloat(formData.weight);

//     if (height <= 49 || height >= 301) {
//       setError('Рост должен быть выше 50 и ниже 300 см');
//       return;
//     }

//     if (weight <= 19 || weight >= 301) {
//       setError('Вес должен быть от 20 до 300 кг');
//       return;
//     }

//     if (user && formData.last_name && formData.name) {
//       const result = await putUserDimentions({
//         user_id: user_id,
//         first_name: formData.name,
//         last_name: formData.last_name,
//         height: formData.height,
//         weight: formData.weight,
//       });
//       if ('data' in result && result.data) {
//         hideModal();
//         setError('');
//       } else if ('error' in result && result.error) {
//         console.log('Error in API response:', JSON.stringify(result));
//       }
//     } else {
//       console.log('User data is missing');
//     }
//   };

//   return (
//     <KeyboardAwareScrollView
//       extraHeight={EXTRA_HEIGHT}
//       keyboardShouldPersistTaps="handled"
//       showsVerticalScrollIndicator={false}>
//       <Modal
//         visible={isModalVisible}
//         transparent={true}
//         onDismiss={hideModal}
//         style={styles.container}>
//         <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
//           <View
//             style={{
//               flex: 1,
//               justifyContent: 'center',
//             }}>
//             <View style={{flex: 1, justifyContent: 'center'}}>
//               <BlurView
//                 style={styles.absolute}
//                 blurType="dark"
//                 blurAmount={8}
//               />
//               <View style={styles.labelRow}>
//                 <TouchableOpacity
//                   onPress={() => hideModal()}
//                   style={styles.backIcon}>
//                   <BackIcon color={Colors.WHITE} />
//                 </TouchableOpacity>
//                 <View style={styles.labelWrapper}>
//                   <Text style={styles.label}>Мои данные</Text>
//                   <View style={styles.divider} />
//                 </View>
//               </View>
//               <View style={{width: width * 0.8, alignItems: 'center'}}>
//                 <View style={styles.modal}>
//                   <DetailsInput
//                     title={'Имя'}
//                     type={'name'}
//                     placeholder={'Имя'}
//                     secure={false}
//                     value={formData.name}
//                     onChange={handleChange}
//                     isForm={true}
//                   />
//                   <DetailsInput
//                     title={'Фамилия'}
//                     placeholder={'Фамилия'}
//                     type={'last_name'}
//                     secure={false}
//                     value={formData.last_name}
//                     onChange={handleChange}
//                     isForm={true}
//                   />
//                   <DetailsInput
//                     title={'Вес (кг)'}
//                     placeholder={'Вес'}
//                     type={'weight'}
//                     secure={false}
//                     value={formData.weight}
//                     onChange={handleChange}
//                     isForm={true}
//                   />
//                   <DetailsInput
//                     title={'Рост (см)'}
//                     placeholder={'Рост'}
//                     type={'height'}
//                     secure={false}
//                     value={formData.height}
//                     onChange={handleChange}
//                     isForm={true}
//                   />
//                   {error.length > 0 && (
//                     <Text style={styles.errMsg}>{error}</Text>
//                   )}
//                   <TouchableOpacity
//                     onPress={onProfileChangePsw}
//                     style={styles.row}>
//                     <LockIcon />
//                     <Text style={styles.changePsw}>Сменить пароль</Text>
//                   </TouchableOpacity>
//                 </View>
//                 <SecondButton
//                   onPress={saveDimentions}
//                   title={'Сохранить'}
//                   w={0.5}
//                   h={65}
//                 />
//               </View>
//             </View>
//           </View>
//         </TouchableWithoutFeedback>
//       </Modal>
//     </KeyboardAwareScrollView>
//   );
// }

// export default DetailsModal;
