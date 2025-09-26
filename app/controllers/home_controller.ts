import type { HttpContext } from '@adonisjs/core/http'
import Blog from '#models/blog'
import Category from '#models/category'
import Tag from '#models/tag'

export default class HomeController {
  async index({ request, inertia }: HttpContext) {
    const search = request.input('search', '')
    const categoryId = request.input('categoryId')
    const tagId = request.input('tagId')

    // 📌 Base query
    const query = Blog.query().preload('category').preload('tags').orderBy('createdAt', 'desc')

    // 🔍 Apply search filter
    if (search) {
      query.where((builder) => {
        builder.whereILike('title', `%${search}%`).orWhereILike('content', `%${search}%`)
      })
    }

    // 📂 Filter by category
    if (categoryId) {
      query.where('category_id', categoryId)
    }

    // 🏷️ Filter by tag
    if (tagId) {
      query.whereHas('tags', (tagQuery) => {
        tagQuery.where('tags.id', tagId)
      })
    }

    const blogs = await query.paginate(1, 10) // page 1, 10 per page
    blogs.baseUrl('/')

    const categories = await Category.all()
    const tags = await Tag.all()

    return inertia.render('home', {
      blogs,
      categories,
      tags,
      filters: {
        search,
        categoryId: categoryId ? Number(categoryId) : null,
        tagId: tagId ? Number(tagId) : null,
      },
    })
  }

  async blogDetails({ params, inertia }: HttpContext) {
    const slug = params.slug
    const blog = await Blog.query()
      .where('slug', slug)
      .preload('category')
      .preload('tags')
      .firstOrFail()

    return inertia.render('blogDetails', { blog })
  }
}
