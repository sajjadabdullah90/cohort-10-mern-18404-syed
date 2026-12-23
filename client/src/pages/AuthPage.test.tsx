import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AuthPage from './AuthPage'

const login = jest.fn().mockResolvedValue(undefined)
const signup = jest.fn().mockResolvedValue(undefined)
jest.mock('../hooks/useAuth', () => ({ useAuth: () => ({ login, signup, loading: false, user: null, logout: jest.fn() }) }))

describe('AuthPage', () => {
  beforeEach(() => { login.mockClear(); signup.mockClear() })
  it('submits login credentials', async () => { const user = userEvent.setup(); render(<AuthPage />); await user.type(screen.getByLabelText('Email'), 'person@example.com'); await user.type(screen.getByLabelText('Password'), 'password1'); await user.click(screen.getByRole('button', { name: 'Sign in' })); expect(login).toHaveBeenCalledWith('person@example.com', 'password1') })
  it('switches to signup and submits profile details', async () => { const user = userEvent.setup(); render(<AuthPage />); await user.click(screen.getByRole('button', { name: /need an account/i })); await user.type(screen.getByLabelText('Name'), 'Person'); await user.type(screen.getByLabelText('Email'), 'person@example.com'); await user.type(screen.getByLabelText('Password'), 'password1'); await user.click(screen.getByRole('button', { name: 'Sign up' })); expect(signup).toHaveBeenCalledWith('Person', 'person@example.com', 'password1') })
})
