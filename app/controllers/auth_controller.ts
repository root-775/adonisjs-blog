import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthController {
  async register({ inertia }: HttpContext) {
    return inertia.render('auth/register')
  }

  async registerPost({ request, response, auth, inertia }: HttpContext) {
    const data = request.only(['fullName', 'email', 'password'])

    const errors: Record<string, string> = {}

    // Validate Full Name
    if (!data.fullName || data.fullName.trim().length < 3) {
      errors.fullName = 'Full name must be at least 3 characters.'
    }

    // Validate Email
    if (!data.email || !data.email.includes('@')) {
      errors.email = 'Please enter a valid email address.'
    } else {
      const existUser = await User.findBy('email', data.email)
      if (existUser) {
        errors.email = 'This email is already registered.'
      }
    }

    // Validate Password
    if (!data.password || data.password.length < 6) {
      errors.password = 'Password must be at least 6 characters.'
    }

    // If there are validation errors → return them
    if (Object.keys(errors).length > 0) {
      return inertia.render('auth/register', {
        errors,
        values: data, // keep user input in the form
      })
    }

    const user = await User.create({ ...data, role: 'admin' })
    await auth.use('web').login(user)
    return response.redirect('/login')
  }

  async login({ inertia }: HttpContext) {
    return inertia.render('auth/login')
  }

  async loginPost({ request, response, auth }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])

    const user = await User.verifyCredentials(email, password)

    await auth.use('web').login(user)

    response.redirect('/dashboard')
  }

  async forgotPassword({ inertia }: HttpContext) {
    return inertia.render('auth/forgot_password')
  }

  async forgotPasswordPost({ request, response, inertia }: HttpContext) {
    const { email, password } = request.all()
    console.log(email, password)
  }
}
