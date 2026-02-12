import { useEffect, useRef, useState } from "react"

enum Operator {
    Add = "+",
    Subtract = "-",
    Multiply = "*",
    Divide = "/"
}

export const useCalculator = () => {

    const [formula, setFormula] = useState("0");
    const [number, setNumber] = useState("0");
    const [prevNumber, setPrevNumber] = useState("0");
    const [subResult, setSubResult] = useState("");

    const lastOperation = useRef<Operator | null>(null);

    useEffect(() => {
        if (lastOperation.current) {
            const currentFormula = prevNumber + lastOperation.current + number;
            setFormula(currentFormula);
        } else {
            setFormula(number);
        }
    }, [number, prevNumber])

    const eraseNumber = () => {
        console.log("erasing 1 number");
        if (number.length === 1) {
            return setNumber("0");
        }
        return setNumber(number.slice(0, -1));
    }

    const clearNumber = () => {
        console.log("clearing number");
        setNumber("0");
        setPrevNumber("0");
        lastOperation.current = null;
        setFormula("0");
        setSubResult("");
    }

    const buildNumber = (numberString: string) => {
        console.log(numberString);

        if (number.includes(".") && numberString === ".") return;

        if (number.startsWith("0") || number.startsWith("-0")) {
            // Decimal point
            if (numberString === ".") {
                console.log("Adding decimal point to number");
                return setNumber(number + numberString);
            }

            if (numberString === "0" && number.includes(".")) {
                console.log("Adding 0 to decimal number");
                return setNumber(number + numberString);
            }

            if (numberString !== "0" && !number.includes(".")) {
                console.log("Replacing 0 with ", numberString);
                return setNumber(numberString);
            }

            if (numberString === "0" && !number.includes(".")) {
                console.log("Number is already 0");
                return;
            }


        }

        return setNumber(number + numberString);
    }

    const calculateSubResult = (): number => {
        const num1 = parseFloat(prevNumber);
        const num2 = parseFloat(number);

        if (!lastOperation.current) return num2;

        switch (lastOperation.current) {
            case Operator.Add:
                return num1 + num2;
            case Operator.Subtract:
                return num1 - num2;
            case Operator.Multiply:
                return num1 * num2;
            case Operator.Divide:
                return num1 / num2;
            default:
                return num2;
        }
    }

    const operationNumber = (operation: Operator) => {
        console.log("Setting operation to ", operation);

        // Si ya hay una operación pendiente, calcular el resultado primero
        if (lastOperation.current && prevNumber !== "0") {
            const result = calculateSubResult();
            setPrevNumber(result.toString());
        } else {
            setPrevNumber(number);
        }

        lastOperation.current = operation;
        setNumber("0");
    }

    const calculateResult = () => {
        console.log("Calculating result");

        if (!lastOperation.current || prevNumber === "0") return;

        const result = calculateSubResult();
        setSubResult(prevNumber + lastOperation.current + number + "=" + result);
        setFormula(result.toString());
        setNumber(result.toString());
        setPrevNumber("0");
        lastOperation.current = null;
    }

    return {
        formula,
        subResult,
        number,
        prevNumber,

        buildNumber,
        eraseNumber,
        clearNumber,
        operationNumber,
        calculateResult,
    }
}