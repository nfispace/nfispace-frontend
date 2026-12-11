const parseFloatToInteger = (listNumber: number[]) => {
    let maxLengthDigit = 0
    let splitInteger: string[] = []
    let splitDecimals: string[] = []
    let divisor = 10

    // find max length of decimals
    listNumber.map((number: number) => {
        const res = number?.toString()?.split('.')
        const decimalDigits = res?.[1]?.length
        if (maxLengthDigit < decimalDigits) {
            maxLengthDigit = decimalDigits
        }

        splitInteger.push(res?.[0])
        splitDecimals.push(res?.[1])
    })
    // calculate divisor follow length of input
    divisor = Math.pow(divisor, maxLengthDigit * listNumber.length)

    // append `0` after decimal
    splitDecimals.map((digit: string, index: number) => {
        if (digit?.length < maxLengthDigit) {
            let newDigit = digit + `0`.repeat(maxLengthDigit - digit.length)
            splitDecimals[index] = newDigit
        } else if (typeof digit === 'undefined') {
            let newDigit = `0`.repeat(maxLengthDigit)
            splitDecimals[index] = newDigit
        }
    })

    // concat result
    let result: number[] = []
    listNumber.map((_number: number, index: number) => {
        let resultNumber = splitInteger[index] + splitDecimals[index]
        result.push(Number(resultNumber))
    })

    return { integerList: result, divisorMultiply: divisor, divisorDefault: 10 ** maxLengthDigit }
}

export const multiplyFloat = (listNumber: number[]) => {
    const { integerList: integerList, divisorMultiply: divisor } = parseFloatToInteger(listNumber)

    // multiply
    let multiply = 1
    integerList.map((integer: number) => {
        multiply *= integer
    })

    // divide
    const result = multiply / divisor
    return result
}

export const minusFloat = (listNumber: number[]) => {
    const { integerList: integerList, divisorDefault: divisor } = parseFloatToInteger(listNumber)

    // minus
    let minus = 0
    integerList.map((integer: number, index: number) => {
        if (index === 0) {
            minus = integer
        } else {
            minus -= integer
        }
    })

    // divide
    const result = minus / divisor
    return result
}

export const plusFloat = (listNumber: number[]) => {
    const { integerList: integerList, divisorDefault: divisor } = parseFloatToInteger(listNumber)

    // plus
    let plus = 0
    integerList.map((integer: number, index: number) => {
        if (index === 0) {
            plus = integer
        } else {
            plus += integer
        }
    })

    // divide
    const result = plus / divisor
    return result
}
