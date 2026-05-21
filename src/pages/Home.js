import { StyleSheet, Text, View, Button } from "react-native";
import { useRoute } from "@react-navigation/native";
import { useNavigation } from "@react-navigation/native";



export default function Home() {
    const navigation = useNavigation()
    const route = useRoute()
    const {email} = route.params || ""

    return (
        <View style={styles.container}>
            <Text style={styles.textOne}>BEM VINDO</Text>
            <Text style={styles.textTwo}>{email}</Text>
            <Button 
                title="RETORNAR A PG INICIAL"
                onPress={() => navigation.navigate("Login")}
            />
            

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#9b2c2cff",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#051650",
    },

    textOne: {
        fontSize: 35,
        color: "#fff"
    },

    textTwo: {
        fontSize: 35,
        color: "#fff"
    }
})