/** Renders every story with the real Storybook preview, so a story that throws fails CI. */
import * as nextPreview from '@storybook/nextjs/dist/preview.mjs'
import { composeStories, setProjectAnnotations } from '@storybook/react'
import { render } from '@testing-library/react'
import type { ComponentType } from 'react'
import { describe, it, vi } from 'vitest'

import * as preview from '../../.storybook/preview'

setProjectAnnotations([nextPreview, preview])

// jsdom does not implement these browser APIs; stub them so only real component errors fail.
Element.prototype.scrollTo = () => {}
HTMLCanvasElement.prototype.getContext = (() => new Proxy({}, { get: () => () => {}, set: () => true })) as never

const modules = import.meta.glob('./**/*.stories.tsx', { eager: true })

describe.each(Object.entries(modules))('%s', (_path, mod) => {
    const stories = Object.entries(composeStories(mod as Parameters<typeof composeStories>[0])) as [string, ComponentType][]
    it.each(stories)('%s renders', async (_name, Story) => {
        const errors: unknown[] = []
        const spy = vi.spyOn(console, 'error').mockImplementation((...args) => errors.push(args))
        render(<Story />)
        await new Promise((r) => setTimeout(r, 0))
        spy.mockRestore()
        const real = errors.filter((e) => !String(e).match(/act\(|Warning:/))
        if (real.length) throw new Error(String(real[0]))
    })
})
