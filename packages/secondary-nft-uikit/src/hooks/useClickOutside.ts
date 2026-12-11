import { RefObject, useEffect, useRef } from 'react'

interface IUseClickOutsideProps {
    handler: (event: MouseEvent | TouchEvent) => void
    isEnabled?: boolean
}

const useClickOutside = <T extends HTMLElement = HTMLElement>(props: IUseClickOutsideProps): RefObject<T> => {
    const ref = useRef<T>(null)
    const { handler, isEnabled = true } = props

    const listener = (event: MouseEvent | TouchEvent) => {
        const el = ref.current
        if (!el || el.contains((event.target as Node) || null) || !isEnabled) {
            return
        }
        handler(event)
    }

    useEffect(() => {
        document.addEventListener('mousedown', listener)
        document.addEventListener('touchstart', listener)

        return () => {
            document.removeEventListener('mousedown', listener)
            document.removeEventListener('touchstart', listener)
        }
    }, [isEnabled])

    return ref
}

export default useClickOutside
