import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Skeleton } from './Skeleton'

describe('atoms/Skeleton', () => {
    describe('skeleton animation', () => {
        it('should pulse', () => {
            render(<Skeleton active={true} type='circle' />)
            expect(skeletonContainer()[0]).toHaveClass('animate-pulse')
        })

        it('should not pulse', () => {
            render(<Skeleton active={false} type='circle' />)
            expect(skeletonContainer()[0]).not.toHaveClass('animate-pulse')
        })
    })

    describe('skeleton classname', () => {
        it('should have classname follow props for type circle', () => {
            render(<Skeleton className='border-red-500' type='circle' />)
            expect(skeletonCircle()[0]).toHaveClass('border-red-500')
        })

        it('should have classname follow props for type square', () => {
            render(<Skeleton className='rounded' type='square' />)
            expect(skeletonSquare()[0]).toHaveClass('rounded')
        })
    })

    describe('skeleton shape', () => {
        it('should circle', () => {
            render(<Skeleton type='circle' />)
            expect(skeletonCircle()[0]).toBeVisible()
        })

        it('should square', () => {
            render(<Skeleton type='square' />)
            expect(skeletonSquare()[0]).toBeVisible()
        })
    })

    describe('skeleton size', () => {
        it('should size follow props', () => {
            render(<Skeleton size={100} type='circle' />)
            expect(skeletonCircle()[0]).toHaveStyle({ height: '100px', width: '100px' })
        })

        it('should height follow props', () => {
            render(<Skeleton height={100} type='square' />)
            expect(skeletonSquare()[0]).toHaveStyle({ height: '100px' })
        })
    })
})

const skeletonContainer = () => screen.getAllByTestId('skeleton-container')
const skeletonCircle = () => screen.getAllByTestId('skeleton-circle')
const skeletonSquare = () => screen.getAllByTestId('skeleton-square')
