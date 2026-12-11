const sortLocalizeFile = () => {
    const fs = require('fs')
    const path = require('path')
    const secondary = require('./src/locales/en/secondary.json')
    const keywords = secondary
    let resultArray = [`{`]
    const getKeyOfKeywords = Object.keys(keywords)?.sort()
    getKeyOfKeywords?.map((key, index) => {
        resultArray = resultArray.concat(`\t"${key}": "${keywords?.[key]}"${index === getKeyOfKeywords?.length - 1 ? '' : ','}`)
        return { [key]: keywords?.[key] }
    })
    resultArray = resultArray.concat(['}'])
    const result = resultArray?.join('\n')
    const writePath = path?.join(__dirname, '/src/locales/en/secondary.json')
    fs.writeFileSync(writePath, result)
    console.log(`Generate "${writePath}" Successfully`)
}

sortLocalizeFile()
