import { View, StyleSheet, Image } from "react-native"

function AppLogoImage() {
  return (
    <Image 
    source={
      require("../assets/images/Logo.png")
    }
    style={styles.image}
    />
  )
}

export default AppLogoImage

const styles = StyleSheet.create({
  image:{
    height: 140,
    width:140,
  }

})