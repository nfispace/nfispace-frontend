export const IsEmpty = (object: any) => {
    if (typeof object === undefined || object === null || object === undefined || object === 'undefined' || object === '')
        return true
    else return false
}
