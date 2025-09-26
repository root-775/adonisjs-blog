import Category from '#models/category'
import type { HttpContext } from '@adonisjs/core/http'
import Slug from 'slug'

export default class CategoriesController {
  /**
   * Display a list of resource
   */
  async index({ inertia }: HttpContext) {
    // fetch fresh list
    const categories = await Category.query().orderBy('created_at', 'desc')
    return inertia.render('categories/Index', {
      categories,
    })
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response }: HttpContext) {
    try {
      const data = request.only(['name'])

      const category = await Category.create({
        name: data.name,
        slug: Slug(data.name),
      })

      return response.redirect('/categories')
    } catch (error) {
      console.error(error)
      return response.internalServerError({ message: 'Failed to create category' })
    }
  }
  /**
   * Handle form submission for the edit action
   */
  async update({ params, response, request }: HttpContext) {
    try {
      const data = request.only(['name'])
      await Category.query().where('id', params.id).update({ name: data.name })
      return response.redirect('/categories')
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
      const category = await Category.findOrFail(params.id)
      await category.delete()

      return response.redirect().back()
    } catch (error) {
      console.error(error)
      return response.status(500).send('Something went wrong!')
    }
  }
}
