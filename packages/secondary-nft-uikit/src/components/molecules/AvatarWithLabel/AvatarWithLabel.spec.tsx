import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { AvatarWithLabel } from './AvatarWithLabel'

describe('molecules/AvatarWithLabel', () => {
    describe('AvatarWithLabel Image', () => {
        it('renders the title with correct styles', () => {
            render(
                <AvatarWithLabel
                    circle
                    label='test-avatar'
                    link='/test'
                    size={40}
                    src='https://flowbite.com/docs/images/people/profile-picture-5.jpg'
                    type='IMAGE'
                />,
            )
            const titleElement = screen.getByText('test-avatar')
            expect(titleElement).toHaveClass('typo-body2-med cursor-pointer truncate text-colors-text-primary')
        })

        it('avatar has class `cursor-pointer`', () => {
            render(
                <AvatarWithLabel
                    circle
                    label='test-avatar'
                    link='/test'
                    size={40}
                    src='https://flowbite.com/docs/images/people/profile-picture-5.jpg'
                    type='IMAGE'
                />,
            )
            const link = screen.getAllByTestId('avatar-link')

            expect(link[0]).toHaveClass('cursor-pointer')
        })

        it('avatar video hav attribute `autoPlay`', () => {
            render(
                <AvatarWithLabel
                    circle
                    label='test-avatar'
                    link='/test'
                    size={40}
                    src='https://flowbite.com/docs/images/people/profile-picture-5.jpg'
                    type='VIDEO'
                />,
            )
            const avatar = screen.getByTestId('avatar-video')

            expect(avatar).toHaveAttribute('autoPlay')
            expect(avatar).toHaveAttribute('loop')
            expect(avatar).toHaveAttribute('height')
            expect(avatar).toHaveAttribute('width')
            expect(avatar).toHaveStyle({
                width: '40px',
                height: '40px',
            })
        })

        it('avatar wrong image url return `Image not available`', () => {
            render(
                <AvatarWithLabel
                    circle
                    label='test-avatar'
                    size={40}
                    src='ttps://flowbite.com/docs/images/people/profile-picture-5.jpg'
                    type='IMAGE'
                />,
            )

            const text = screen.getByText('Image not available')
            expect(text).toHaveTextContent('Image not available')
        })

        it('matches snapshot when isShow is true', () => {
            const { container } = render(
                <AvatarWithLabel
                    circle
                    label='test-avatar'
                    link='/test'
                    size={40}
                    src='https://flowbite.com/docs/images/people/profile-picture-5.jpg'
                    type='IMAGE'
                />,
            )
            expect(container).toMatchInlineSnapshot(`
              <div>
                <div
                  class="flex items-center justify-start gap-spacing-xl"
                >
                  <a
                    aria-label="avatar-undefined"
                    class="cursor-pointer"
                    data-testid="avatar-link"
                    href="/test"
                  >
                    <div
                      data-testid="avatar-image-container"
                      style="position: relative; min-width: 40px; min-height: 40px;"
                    >
                      <div
                        class="absolute left-0 top-0 z-10 h-full w-full border rounded-xl border-[#00000014]"
                      />
                      <picture>
                        <img
                          alt="avatar-img"
                          class="aspect-square rounded-full undefined z-0"
                          data-nimg="1"
                          decoding="async"
                          height="40"
                          loading="lazy"
                          src="http://localhost:3000/api/v1/cdn/image/width=40,height=40,quality=50,format=webp/https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                          style="color: transparent;"
                          width="40"
                        />
                      </picture>
                    </div>
                  </a>
                  <a
                    class=""
                    href="/test"
                  >
                    <p
                      class="typo-body2-med inline-flex items-center justify-start gap-2 text-colors-text-primary"
                    >
                      <span
                        class="typo-body2-med cursor-pointer truncate text-colors-text-primary"
                      >
                        test-avatar
                      </span>
                    </p>
                  </a>
                </div>
              </div>
            `)
        })
    })
})
