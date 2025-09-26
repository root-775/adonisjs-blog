import Tag from '#models/tag'
import type { HttpContext } from '@adonisjs/core/http'
import Slug from 'slug'

export default class TagsController {
  /**
   * Display a list of resource
   */
  async index({ inertia }: HttpContext) {
    // fetch fresh list
    const tags = await Tag.query().orderBy('created_at', 'desc')
    return inertia.render('tag/Index', {
      tags,
    })
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response }: HttpContext) {
    try {
      const data = request.only(['name'])

      await Tag.create({
        name: data.name,
        slug: Slug(data.name),
      })

      return response.redirect().back()
    } catch (error) {
      console.error(error)
      return response.internalServerError({ message: 'Failed to create tag' })
    }
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response }: HttpContext) {
    try {
      const data = request.only(['name'])
      await Tag.query().where('id', params.id).update({ name: data.name })
      return response.redirect().back()
    } catch (error) {
      console.error(error)
      return response.internalServerError({ message: 'Failed to create category' })
    }
  }

  /**
   * Delete record
   */
  async destroy({ params, response }: HttpContext) {
    try {
      const tag = await Tag.findOrFail(params.id)
      await tag.delete()

      return response.redirect().back()
    } catch (error) {
      console.error(error)
      return response.status(500).send('Something went wrong!')
    }
  }
}
