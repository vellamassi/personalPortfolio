import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Button from '../../components/Button'

describe('Button component', () => {
    it('renders the button text', () => {
        render(<Button href="https://www.google.com">Visit Google</Button>)

        expect(screen.getByRole('link', { name: 'Visit Google' })).toBeInTheDocument()
    })

    it('has the correct href', () => {
        render(<Button href="https://www.google.com">Visit Google</Button>)

        expect(screen.getByRole('link')).toHaveAttribute('href', 'https://www.google.com')
    })

    it('opens in a new tab', () => {
        render(<Button href="https://www.google.com">Visit Google</Button>)

        expect(screen.getByRole('link')).toHaveAttribute('target', '_blank')
    })

    it('has the correct rel attributes', () => {
        render(<Button href="https://www.google.com">Visit Google</Button>)

        expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer')
    })
})
