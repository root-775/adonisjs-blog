import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import vine from '@vinejs/vine'
import hash from '@adonisjs/core/services/hash'

export default class ProfilesController {
  async logout({ auth, response }: HttpContext) {
    await auth.use('web').logout()
    return response.redirect('/login')
  }

  async profile({ inertia, auth }: HttpContext) {
    const user = auth.user!
    return inertia.render('auth/profile', {
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    })
  }

  // PUT: update profile
  async update({ request, response, auth }: HttpContext) {
    const user = auth.user!
    if (!user) {
      return response.unauthorized({ message: 'Not authenticated' })
    }

    // ✅ Inline validation (no external file)
    const validator = vine.compile(
      vine.object({
        fullName: vine.string().minLength(3).maxLength(100),
        email: vine.string().email(),
        password: vine.string().minLength(6).optional(),
      })
    )

    const payload = await request.validateUsing(validator)

    user.fullName = payload.fullName
    user.email = payload.email

    // only update password if provided
    if (payload.password) {
      user.password = await hash.make(payload.password)
    }

    await user.save()

    return response.redirect().back()
  }

  async dashboard({ inertia }: HttpContext) {
    return inertia.render('Dashboard')
  }
}
