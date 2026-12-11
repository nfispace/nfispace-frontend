import { expect, it } from 'vitest'

const validatePhoneNumber = (phoneNumber: string) => {
    const phoneWithoutDash = phoneNumber?.replaceAll('-', '')
    const numberList: string[] = []

    if (phoneNumber?.length >= 3) {
        if (phoneWithoutDash.substring(0, 3)) {
            numberList.push(phoneWithoutDash.substring(0, 3))
        }
        if (phoneWithoutDash.substring(3, 6)) {
            numberList.push(phoneWithoutDash.substring(3, 6))
        }
        if (phoneWithoutDash.substring(6, 10)) {
            numberList.push(phoneWithoutDash.substring(6, 10))
        }
        return numberList.join('-')
    }

    return phoneWithoutDash
}

export default validatePhoneNumber

it('should format phone number with dashes', () => {
    expect(validatePhoneNumber('1234567890')).toBe('123-456-7890')
    expect(validatePhoneNumber('123-456-7890')).toBe('123-456-7890')
    expect(validatePhoneNumber('123456789')).toBe('123-456-789')
})

it('should handle phone numbers with less than 3 digits', () => {
    expect(validatePhoneNumber('12')).toBe('12')
    expect(validatePhoneNumber('1')).toBe('1')
    expect(validatePhoneNumber('')).toBe('')
})

it('should handle phone numbers with dashes', () => {
    expect(validatePhoneNumber('123-456-7890')).toBe('123-456-7890')
    expect(validatePhoneNumber('123-456-789')).toBe('123-456-789')
})

it('should handle undefined phone numbers', () => {
    // Callers may pass an untyped value at runtime, so exercise the undefined path explicitly.
    expect(validatePhoneNumber(undefined as unknown as string)).toBe(undefined)
})
