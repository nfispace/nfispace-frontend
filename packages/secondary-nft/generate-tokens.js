/* eslint-disable @typescript-eslint/no-unused-vars */
const { readFile } = require('fs/promises')
const fs = require('fs')
const path = require('path')

const typeObjCategory = {
    color: 'colors',
    lineHeights: 'lineHeight',
    radius: 'borderRadius',
    dimension: 'spacing',
    boxShadow: 'boxShadow',
    paragraphSpacing: 'letterSpacing',
    letterSpacing: 'letterSpacing',
    fontWeights: 'fontWeight',
    fontFamilies: 'fontFamily',
    fontSizes: 'fontSize',
    textCase: 'textDecorationThickness',
    textDecoration: 'textDecorationColor',
}

const fontWeightValue = {
    medium: 500,
    regular: 400,
    semibold: 600,
    bold: 700,
}

const mergeJson = (classObj, defaultStyle) => {
    const classFields = Object.keys(classObj)
    const defaultFields = Object.keys(defaultStyle)
    let resultObj = {}
    classFields?.map((e) => {
        resultObj[e] = {
            ...resultObj[e],
            ...classObj[e],
        }
    })

    defaultFields?.map((e) => {
        resultObj[e] = {
            ...resultObj[e],
            ...defaultStyle[e],
        }
    })
    const { ['custom']: undefined, ...objs } = resultObj

    const {
        ['varClass']: {},
        ...cls
    } = objs
    return {
        customComponent: { ...resultObj['custom'] },
        baseCompomnent: { ...cls },
        varClass: classObj?.varClass?.concat(defaultStyle?.varClass),
    }
}

const shadowCreate = (shadowValue) => {
    if (Array.isArray(shadowValue)) {
        return shadowValue?.map((e) => {
            return `${e?.x}px ${e?.y}px ${e?.blur}px ${e?.spread}px ${e?.color}`
        })
    } else {
        return `${shadowValue?.x}px ${shadowValue?.y}px ${shadowValue?.blur}px ${shadowValue?.spread}px ${shadowValue?.color}`
    }
}

const typographyCreate = (typoObj) => {
    return {
        ...typoObj,
        fontWeight: fontWeightValue[typoObj?.fontWeight?.toLowerCase()],
        lineHeight: `${typoObj?.lineHeight}px`,
        fontSize: `${typoObj?.fontSize}px`,
        paragraphSpacing: `${typoObj?.paragraphSpacing}px`,
    }
}

const accessProperty = (nestedPath, obj) => {
    let p = nestedPath?.replace(/[{}]/g, '')
    return p.split('.').reduce((o, i) => o[i], obj)
}

const convertValue = (obj, styleObj) => {
    const objs = {
        ...obj,
    }
    const fields = Object.keys(obj)
    fields?.map((e) => {
        if (e !== 'type') {
            if (String(obj[e])?.includes('{')) {
                const v = accessProperty(obj[e], styleObj)
                objs[e] = v?.value
            }
        }
    })

    return objs
}

const convertDefaultStyle = async (styleObj, typeObj, originalStyle, parentName = '') => {
    if (typeof styleObj === 'object') {
        const fields = Object?.keys(styleObj)
        for (const f of fields) {
            const className = `${
                parentName !== '' ? `${parentName?.toLowerCase()?.split(' ')?.join('-')}-` : ''
            }${f}`?.toLowerCase()
            if (!styleObj[f]?.type) {
                await convertDefaultStyle(styleObj[f], typeObj, originalStyle, className)
            } else {
                const result =
                    typeof styleObj[f]?.value === 'string'
                        ? styleObj[f]?.value
                        : await convertValue(styleObj[f]?.value, originalStyle)
                if (styleObj[f]?.type === 'typography') {
                    const valueObj = await convertValue(styleObj[f]?.value, originalStyle)
                    const typoResult = await typographyCreate(valueObj)
                    typeObj['custom'] = {
                        ...typeObj['custom'],
                        [`.${className?.toLowerCase()}`]: typoResult,
                    }
                } else if (styleObj[f]?.type === 'boxShadow') {
                    const resultShadow = await shadowCreate(styleObj[f]?.value)
                    typeObj[typeObjCategory[styleObj[f]?.type]] = {
                        ...typeObj[typeObjCategory[styleObj[f]?.type]],
                        [`${className?.toLowerCase()}`]: resultShadow,
                    }
                    typeObj['varClass'] = String(typeObj['varClass']).concat(`\n--${className?.toLowerCase()}: ${resultShadow};`)
                } else if (className?.toLowerCase()?.includes('gradient')) {
                    typeObj['custom'] = {
                        ...typeObj['custom'],
                        [`.${className?.toLowerCase()}`]: { background: result },
                    }
                    typeObj['varClass'] = String(typeObj['varClass']).concat(`\n--${className?.toLowerCase()}: ${result};`)
                } else {
                    typeObj[typeObjCategory[styleObj[f]?.type]] = {
                        ...typeObj[typeObjCategory[styleObj[f]?.type]],
                        [className?.toLowerCase()]: isNaN(result) ? result : `${result}px`,
                    }

                    if (styleObj[f]?.type === 'fontWeights') {
                        typeObj['varClass'] = String(typeObj['varClass']).concat(
                            `\n--${className?.toLowerCase()}: ${fontWeightValue[result?.toLowerCase()]};`,
                        )
                    } else {
                        typeObj['varClass'] = String(typeObj['varClass']).concat(
                            `\n--${className?.toLowerCase()}: ${isNaN(result) ? result : `${result}px`};`,
                        )
                    }
                }
            }
        }
    }
}

const createJSON = async (dir, obj, classValue, styleObj, key) => {
    if (dir?.toLowerCase().includes('radius')) {
        classValue[typeObjCategory['radius']] = {
            ...classValue[typeObjCategory['radius']],
            [key?.toLowerCase()]: String(obj?.value)?.includes('{')
                ? await accessProperty(obj?.value, styleObj)?.value
                : obj?.value,
        }
    } else {
        classValue[typeObjCategory[obj?.type]] = {
            ...classValue[typeObjCategory[obj?.type]],
            [key?.toLowerCase()]: String(obj?.value)?.includes('{')
                ? await accessProperty(obj?.value, styleObj)?.value
                : obj?.value,
        }
    }

    classValue['varClass'] = String(classValue['varClass']).concat(
        ` \n--${key?.toLowerCase()}: ${
            String(obj?.value)?.includes('{') ? await accessProperty(obj?.value, styleObj)?.value : obj?.value
        };`,
    )
}

const recursiveGetValue = async (dir, obj, classValue, styleObj, parentText = '') => {
    if (typeof obj === 'object') {
        const keys = Object.keys(obj)
        for (const key of keys) {
            let textInside = parentText ? parentText + '-' + key : key
            const inObject = Object.keys(obj[key])
            if (obj[key]?.value) {
                // create class object json
                await createJSON(dir, obj[key], classValue, styleObj, textInside)

                // check if have more deps child
                const findHideParam = inObject.filter(
                    (f) => f !== 'value' && f !== 'type' && f !== 'parent' && f !== 'description',
                )
                for (const f of findHideParam) {
                    const textInsideFindHideParam = textInside ? textInside + '-' + f : f
                    await recursiveGetValue(dir, obj[key][f], classValue, styleObj, textInsideFindHideParam)
                }
            } else {
                await recursiveGetValue(dir, obj[key], classValue, styleObj, textInside)
            }
        }
    }
}

const readFileJSON = async (filePath) => {
    if (!filePath?.includes('.DS_Store')) {
        const jsonStr = await readFile(filePath, 'utf8')
        return JSON.parse(jsonStr)
    }
}

const readClassNameFile = async (dir, defaultStyle, classObj) => {
    const files = await fs.readdirSync(dir, { withFileTypes: true })
    for (const file of files) {
        if (file.isDirectory()) {
            await readClassNameFile(path.join(dir, file.name), defaultStyle, classObj)
        } else {
            const isExcept = path.join(dir, file.name)
            if (!isExcept?.toLowerCase()?.includes('primitives') && !isExcept?.toLowerCase()?.includes('style')) {
                const pa = await path.join(dir, file.name)
                const result = await readFileJSON(pa)
                await recursiveGetValue(path.join(dir, file.name), result, classObj, defaultStyle, (filedName = ''))
            }
        }
    }
}

const readAllFiles = async (dir, jsonObj) => {
    let defaultStyle = {
        varClass: ``,
    }
    const files = await fs.readdirSync(dir, { withFileTypes: true })
    for (const file of files) {
        if (file.isDirectory()) {
            await readAllFiles(path.join(dir, file.name), jsonObj)
        } else {
            const pa = await path.join(dir, file.name)

            if (pa?.toLowerCase()?.includes('primitives')) {
                const result = await readFileJSON(pa)
                primitiveObj = { ...result }
                jsonObj.primitiveObj = { ...result }
            }

            if (pa?.toLowerCase()?.includes('style')) {
                const result = await readFileJSON(pa)
                await convertDefaultStyle(result, defaultStyle, result)
                jsonObj.defaultStyle = { ...defaultStyle }
                jsonObj.varClass = defaultStyle?.varClass
            }
        }
    }
}

const main = async () => {
    let jsonObj = {}
    let className = {
        varClass: ``,
    }
    console.log('Start generating...')
    await readAllFiles('./public/design-tokens/', jsonObj)
    await readClassNameFile('./public/design-tokens/', { ...jsonObj.primitiveObj }, className)
    const resultJson = await mergeJson(className, jsonObj.defaultStyle)
    const { ['varClass']: undefined, ...jsonData } = resultJson
    await fs.writeFile('./design-token-class.js', `module.exports = ${JSON.stringify(jsonData, null, 2)}`, function (err) {
        if (err) throw err
        console.log('complete generate tailwind config')
    })

    await fs.writeFile('./design-token-var.css', `:root {${resultJson?.varClass}\n}`, function (err) {
        if (err) throw err
        console.log('complete generate css var tokens')
    })
}

main()
