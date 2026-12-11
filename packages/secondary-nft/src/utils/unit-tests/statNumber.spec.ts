import { describe, expect, it } from 'vitest'

import statNumber from '../statNumber'

describe('statNumber', () => {
    it('should return 0 for null or undefined input', () => {
        expect(statNumber(null)).toBe('0')
        expect(statNumber(undefined)).toBe('0')
    })

    it('should return "< 0.01" for numbers less than 0.01', () => {
        expect(statNumber(0.001)).toBe('< 0.01')
    })

    it('should return "< 1" for numbers less than 1 if decimal is negative number', () => {
        expect(statNumber(0.001, -2)).toBe('< 1')
    })

    it('should return "< 0.001" for numbers less than 0.001 with 3 decimals', () => {
        expect(statNumber(0.0001, 3)).toBe('< 0.001')
    })

    it('should return the number without decimals for numbers between 100000 and 999999', () => {
        expect(statNumber(123456)).toBe('123K')
        expect(statNumber(987654)).toBe('987K')
    })

    it('should return the number as is for numbers less than 1000', () => {
        expect(statNumber(123)).toBe('123')
        expect(statNumber(999)).toBe('999')
    })

    it('should return the number in K for numbers between 1000 and 999999', () => {
        expect(statNumber(1000)).toBe('1K')
        expect(statNumber(1234)).toBe('1.23K')
        expect(statNumber(999999)).toBe('999.99K')
    })

    it('should return the number in M for numbers greater than or equal to 1,000,000', () => {
        expect(statNumber(1000000)).toBe('1M')
        expect(statNumber(1234567)).toBe('1.23M')
    })

    it('should handle larger numbers with G and T suffixes', () => {
        expect(statNumber(1000000000)).toBe('1G')
        expect(statNumber(1000000000000)).toBe('1T')
    })

    it('should handle decimals correctly', () => {
        expect(statNumber(1234.5678, 3)).toBe('1.234K')
        expect(statNumber(1234.5678, 1)).toBe('1.2K')
    })

    it('should handle 0 decimals correctly', () => {
        expect(statNumber(1234.5678, 0)).toBe('1K')
    })

    it('should handle negative decimals correctly', () => {
        expect(statNumber(1234.5678, -1)).toBe('1K')
    })

    it('should add a space between the number and suffix when cursive is false', () => {
        expect(statNumber(1234, 2, false)).toBe('1.23 K')
    })
})
