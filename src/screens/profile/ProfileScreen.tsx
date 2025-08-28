
import { View, Text, FlatList, ActivityIndicator, SafeAreaView, ScrollView } from "react-native";
import styles from "./ProfileScreenStyle";
import MainButton from "../../components/MainButton/MainButton";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";

// import DetailsModal from "../../components/DetailsModal/DetailsModal";

import {
  CupIcon,
  EditProfileIcon,
  EmptyCoinIcon,
  ProfileUserIcon,
  SupportIcon,
} from '../../../assets/icons/index';


export default function ProfileScreen() {


 
  const buttons = [
    {
      icon: '',
      name: 'Мои данные',
      onPress: () => console.log('My Data'),
      img: <EditProfileIcon />,
    },
    {
      icon: '',
      name: 'Поддержка',
      onPress: () => console.log('ProfileSupport'),
      img: <SupportIcon />,
    },
    {
      icon: '',
      name: 'Команде проекта\nна кофе',
      onPress: () => console.log('donate'),
      img: <CupIcon />,
    },
  ];



  const emptyachievements = [
    {
      name: 'first',
      image: <EmptyCoinIcon />,
    },
    {
      name: 'second',
      image: <EmptyCoinIcon />,
    },
    {
      name: 'third',
      image: <EmptyCoinIcon />,
    },
    {
      name: 'fourth',
      image: <EmptyCoinIcon />,
    },
  ];




  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.mainTitle}>Мой профиль</Text>
        <View style={styles.dividerLogo} />
        <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
          <View style={{ alignItems: 'center' }}>
            <View style={styles.profileWrapper}>
              <ProfileUserIcon />
              <View style={styles.levelWrapper}>
                <Text style={styles.levelTitle}>
                  12 lvl
                </Text>
              </View>
            </View>
            <Text style={styles.mainTitle}>
              Имя Фамилия
            </Text>
            <Text style={styles.status}>Ранг</Text>
            <View style={styles.infoRow}>
              <View style={styles.infoColumn}>
                <Text style={styles.infoValue}>
                  12
                </Text>
                <Text style={styles.infoName}>турниры</Text>
              </View>
              <Text style={styles.miniDivider}>|</Text>
              <View style={styles.infoColumn}>
                <Text style={styles.infoValue}>
                  100000
                </Text>
                <Text style={styles.infoName}>очки</Text>
              </View>
              <Text style={styles.miniDivider}>|</Text>
              <View style={styles.infoColumn}>
                <Text style={styles.infoValue}>25</Text>
                <Text style={styles.infoName}>уровень</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.emptyAchievementsWrapper}>
              {emptyachievements.map((item, ind) => (
                <View key={ind} style={styles.emptyWrapper}>
                  <View style={styles.achievementsImage}>{item.image}</View>
                </View>
              ))}
              <Text style={styles.emptyTitle}>
                Скоро здесь откроется магазин, где ты сможешь обменять свои
                очки!
              </Text>
            </View>
            <View style={styles.dividerBottom} />
            {buttons.map((item, ind) => (
              <View style={styles.button} key={ind}>
                <MainButton
                  title={item.name}
                  onPress={item.onPress}
                  h={54}
                  w={0.8}
                  disabled={true}
                  img={item.img}
                  titleStyle={ind === 2 ? styles.buttonText : {}}
                />
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
      {/* <DetailsModal /> */}
      <View style={styles.divider} />
    </SafeAreaView>
  );
}