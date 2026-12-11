import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { Avatar } from './Avatar'

vi.mock('../../../helpers/imageTransformation', () => ({
    __esModule: true,
    default: () => <div data-testid='mock-image-transform' />,
}))

describe('Avatar Component', () => {
    describe('IMAGE Avatar', () => {
        it('should render ImageTransform when src is valid', () => {
            render(
                <Avatar
                    size={40}
                    src='https://images.unsplash.com/photo-1593349480506-8433634cdcbe?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                    type='IMAGE'
                />,
            )

            const image = screen.getByTestId('mock-image-transform')
            expect(image).toBeInTheDocument()
        })

        it('should render fallback message when src is invalid', () => {
            render(<Avatar size={40} src='invalid-url' type='IMAGE' />)

            const fallback = screen.getByText('Image not available')
            expect(fallback).toBeInTheDocument()
        })

        it('should render Image with correct alt, width, and height', () => {
            render(
                <Avatar
                    name='Test Avatar'
                    size={40}
                    src='https://images.unsplash.com/photo-1593349480506-8433634cdcbe?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                    type='IMAGE'
                />,
            )

            const imageContainer = screen.getByTestId('avatar-image-container')
            expect(imageContainer).toHaveStyle({ minWidth: '40px', minHeight: '40px' })
        })
    })

    describe('VIDEO Avatar', () => {
        it('should apply correct size to video', () => {
            render(<Avatar size={40} src='https://example.com/avatar.mp4' type='VIDEO' />)

            const video = screen.getByTestId('avatar-video')
            expect(video).toHaveStyle({ width: '40px', height: '40px' })
        })
    })

    describe('Link behavior', () => {
        it('should render a Link component when link prop is provided', () => {
            render(
                <Avatar
                    link='/profile'
                    size={40}
                    src='https://images.unsplash.com/photo-1593349480506-8433634cdcbe?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                    type='IMAGE'
                />,
            )

            const link = screen.getByTestId('avatar-link')
            expect(link).toHaveAttribute('href', '/profile')
        })

        it('should render a section when no link prop is provided', () => {
            render(
                <Avatar
                    size={40}
                    src='https://images.unsplash.com/photo-1593349480506-8433634cdcbe?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                    type='IMAGE'
                />,
            )

            const section = screen.getByTestId('avatar-link')
            expect(section).toBeInTheDocument()
        })
    })
})
