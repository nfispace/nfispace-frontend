import { Component, ErrorInfo, ReactNode } from 'react'

import ErrorScreen from './ErrorScreen'

interface IErrorBoundaryProps {
    children: ReactNode
}

interface IErrorBoundaryState {
    hasError: boolean
}

/** Catches render errors below it so one broken component does not blank the whole app. */
class ErrorBoundary extends Component<IErrorBoundaryProps, IErrorBoundaryState> {
    state: IErrorBoundaryState = { hasError: false }

    static getDerivedStateFromError(): IErrorBoundaryState {
        return { hasError: true }
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error('Unhandled render error', error, info.componentStack)
    }

    render() {
        if (!this.state.hasError) return this.props.children

        return (
            <ErrorScreen
                action={
                    <button
                        className='typo-body2-semi text-colors-text-brand underline'
                        onClick={() => window.location.reload()}
                        type='button'
                    >
                        Try again
                    </button>
                }
                message='We could not load this page. Please try again in a moment.'
                title='Something went wrong'
            />
        )
    }
}

export default ErrorBoundary
