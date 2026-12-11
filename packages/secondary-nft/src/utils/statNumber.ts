const statNumber = (num: number, decimals = 2, cursive = true) => {
    if (!num) return `0`

    const k = 1000
    const dm = decimals < 0 ? 0 : decimals

    if (num < 1 / Math.pow(10, dm)) {
        return `< ${1 / Math.pow(10, dm)}`
    }

    const sizes = ['', 'K', 'M', 'G', 'T']

    const i = num < 1000 ? 0 : Math.floor(Math.log(num) / Math.log(k))

    const div = num < 1000 ? 1 : Math.pow(k, i)

    let result = undefined

    const numberToString = (num / div)?.toString()

    const pre = numberToString?.split('.')?.[0]
    const post = numberToString?.split('.')?.[1]
    const subStringPost = post ? post?.substring(0, dm) : undefined
    if (num >= 100000 && num < 999999) {
        result = `${pre}`
    } else {
        result = `${pre}${subStringPost ? `.${subStringPost}` : ''}`
        result = parseFloat(result)
    }

    return cursive ? `${result}${sizes[i]}` : `${result} ${sizes[i]}`
}

export default statNumber
