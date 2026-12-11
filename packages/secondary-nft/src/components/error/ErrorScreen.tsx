import Link from 'next/link'
import { ReactNode } from 'react'

interface IErrorScreenProps {
    code?: number
    title: string
    message: string
    action?: ReactNode
}

/** Full-page error state. Kept free of Layout so it still renders when the app shell is what failed. */
const ErrorScreen = ({ code, title, message, action }: IErrorScreenProps) => (
    <main className='flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center'>
        {code && <p className='typo-h1-semi text-colors-text-brand'>{code}</p>}
        <h1 className='typo-h3-semi text-colors-text-primary'>{title}</h1>
        <p className='typo-body2-reg text-colors-text-secondary max-w-md'>{message}</p>
        {action ?? (
            <Link className='typo-body2-semi text-colors-text-brand underline' href='/'>
                Go to home page
            </Link>
        )}
    </main>
)

export default ErrorScreen
