import ButtonApp from "@/components/ButtonApp";
import ResultText from "@/components/resultText";
import { Text, View } from "react-native";
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { useCalculator } from "@/hooks/useCalculator";

enum Operator {
    Add = "+",
    Subtract = "-",
    Multiply = "*",
    Divide = "/"
}

const CalculatorApp = () => {

    const { formula, subResult, buildNumber, eraseNumber, clearNumber, operationNumber, calculateResult } = useCalculator();

    return (
        <View style={{ gap: 5 }}>
            <ResultText
                text={formula}
                type="main"
            />
            <ResultText
                text={subResult}
                type="secondary"
            />

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                <ButtonApp color="gray" value="AC" onPress={() => clearNumber()} />
                <ButtonApp color="gray" value={<Entypo name="erase" size={24} />} onPress={() => eraseNumber()} />
                <ButtonApp color="blue" value={<FontAwesome6 name="divide" size={24} />} onPress={() => operationNumber(Operator.Divide)} />
                <ButtonApp color="blue" value={<FontAwesome6 name="xmark" size={24} />} onPress={() => operationNumber(Operator.Multiply)} />
            </View>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                <ButtonApp value="7" onPress={() => buildNumber("7")} />
                <ButtonApp value="8" onPress={() => buildNumber("8")} />
                <ButtonApp value="9" onPress={() => buildNumber("9")} />
                <ButtonApp color="blue" value={<Entypo name="minus" size={24} />} onPress={() => operationNumber(Operator.Subtract)} />
            </View>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                <ButtonApp value="4" onPress={() => buildNumber("4")} />
                <ButtonApp value="5" onPress={() => buildNumber("5")} />
                <ButtonApp value="6" onPress={() => buildNumber("6")} />
                <ButtonApp color="blue" value="+" onPress={() => operationNumber(Operator.Add)} />
            </View>

            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <ButtonApp value="1" onPress={() => buildNumber("1")} />
                        <ButtonApp value="2" onPress={() => buildNumber("2")} />
                        <ButtonApp value="3" onPress={() => buildNumber("3")} />
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <ButtonApp value="0" isWide={true} onPress={() => buildNumber("0")} />
                        <ButtonApp value="." onPress={() => buildNumber(".")} />
                    </View>
                </View>
                <ButtonApp color="blue" value="=" isTall={true} onPress={() => calculateResult()} />
            </View>
        </View>
    )
}
export default CalculatorApp;