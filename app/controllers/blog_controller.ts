import Blog from '#models/blog'
import Category from '#models/category'
import Tag from '#models/tag'
import type { HttpContext } from '@adonisjs/core/http'
import vine from '@vinejs/vine'
import app from '@adonisjs/core/services/app'
import Slug from 'slug'

export default class BlogController {
  /**
   * Return list of all posts or paginate through
   * them
   */
  async index({ inertia, request }: HttpContext) {
    // const blogs = await Blog.all()
    // const categories = await Category.all()
    // return inertia.render('blog/IndexBlog', { blogs: blogs, categories: categories })

    // // Get page query param (default 1)
    // const page = request.input('page', 1)

    // // Paginate blogs (10 per page for example)
    // const blogs = await Blog.query().paginate(page, 10)

    // // Serialize so Inertia gets meta data too
    // blogs.baseUrl('/blog') // important for pagination links

    // const categories = await Category.all()

    // return inertia.render('blog/IndexBlog', {
    //   blogs,
    //   categories,
    // })

    const page = request.input('page', 1)
    const search = request.input('search', '')
    const category = request.input('category', '')
    const status = request.input('status', '')

    let query = Blog.query()

    if (search) {
      query = query.where('title', 'like', `%${search}%`)
    }

    if (category) {
      query = query.where('category_id', category)
    }

    if (status === 'published') {
      query = query.where('published', 1)
    } else if (status === 'draft') {
      query = query.where('published', 0)
    }

    const blogs = await query.preload('category').preload('tags').paginate(page, 10)
    // const blogs = await query.paginate(page, 10)

    blogs.baseUrl('/blog')

    const categories = await Category.all()

    return inertia.render('blog/IndexBlog', {
      blogs,
      categories,
      filters: { search, category, status }, // send current filters back
    })
  }

  /**
   * Render the form to create a new post.
   *
   * Not needed if you are creating an API server.
   */
  async create({ inertia }: HttpContext) {
    let categories = await Category.all()
    let tags = await Tag.all()
    return inertia.render('blog/CreatePost', {
      categories: categories,
      tags: tags,
    })
  }

  /**
   * Handle form submission to create a new post
   */
  async store({ request, response }: HttpContext) {
    // ✅ Inline validation
    const validator = vine.compile(
      vine.object({
        title: vine.string().minLength(3),
        content: vine.string().minLength(10),
        excerpt: vine.string().optional(),
        metaTitle: vine.string().optional(),
        metaDescription: vine.string().optional(),
        published: vine.boolean().optional(),
        categoryId: vine.number().optional(),
        tags: vine.array(vine.number()).optional(),
        featuredImage: vine
          .file({
            size: '2mb',
            extnames: ['jpg', 'jpeg', 'png', 'webp'],
          })
          .optional(),
      })
    )

    const payload = await request.validateUsing(validator)

    // ✅ Handle featured image
    let imagePath: string | null = null
    if (payload.featuredImage) {
      const fileName = `${Date.now()}.${payload.featuredImage.extname}`
      await payload.featuredImage.move(app.makePath('uploads/blogs'), {
        name: fileName,
        overwrite: true,
      })
      imagePath = `uploads/blogs/${fileName}`
    }

    // ✅ Create blog
    const blog = await Blog.create({
      title: payload.title,
      slug: Slug(payload.title),
      content: payload.content,
      excerpt: payload.excerpt,
      metaTitle: payload.metaTitle,
      metaDescription: payload.metaDescription,
      published: payload.published ?? false,
      categoryId: payload.categoryId ?? null,
      featuredImage: imagePath,
    })

    // ✅ Attach tags (if provided)
    if (payload.tags && payload.tags.length > 0) {
      await blog.related('tags').attach(payload.tags)
    }

    return response.redirect().toPath(`/blog`)
  }

  /**
   * Display a single post by id.
   */
  async show({ params }: HttpContext) {}

  /**
   * Render the form to edit an existing post by its id.
   *
   * Not needed if you are creating an API server.
   */
  async edit({ params, inertia }: HttpContext) {
    const blog = await Blog.findOrFail(params.id)
    const categories = await Category.all()
    const tags = await Tag.all()
    await blog.load('tags')
    await blog.load('category')

    return inertia.render('blog/EditBlog', {
      blogId: params.id,
      blog,
      categories,
      tags,
    })
  }

  /**
   * Handle the form submission to update a specific post by id
   */
  async update({ params, request, response }: HttpContext) {
    const blog = await Blog.findOrFail(params.id)

    const validator = vine.compile(
      vine.object({
        title: vine.string().minLength(3),
        content: vine.string().minLength(10),
        excerpt: vine.string().optional(),
        metaTitle: vine.string().optional(),
        metaDescription: vine.string().optional(),
        published: vine.boolean().optional(),
        categoryId: vine.number().optional(),
        tags: vine.array(vine.number()).optional(),
        featuredImage: vine
          .file({
            size: '2mb',
            extnames: ['jpg', 'jpeg', 'png', 'webp'],
          })
          .optional(),
      })
    )

    const payload = await request.validateUsing(validator)

    // ✅ Handle featured image
    let imagePath: string | null = blog.featuredImage
    if (payload.featuredImage) {
      const fileName = `${Date.now()}.${payload.featuredImage.extname}`
      await payload.featuredImage.move(app.makePath('uploads/blogs'), {
        name: fileName,
        overwrite: true,
      })
      imagePath = `uploads/blogs/${fileName}`
    }

    // ✅ Update blog
    blog.title = payload.title
    blog.content = payload.content
    blog.excerpt = payload.excerpt ?? ''
    blog.metaTitle = payload.metaTitle ?? ''
    blog.metaDescription = payload.metaDescription ?? ''
    blog.published = payload.published ?? false
    blog.categoryId = payload.categoryId ?? null
    blog.featuredImage = imagePath

    await blog.save()

    // ✅ Sync tags (if provided)
    if (payload.tags) {
      await blog.related('tags').sync(payload.tags)
    }

    return response.redirect().toPath(`/blog`)
  }

  /**
   * Handle the form submission to delete a specific post by id.
   */
  async destroy({ params, response }: HttpContext) {
    const blog = await Blog.findOrFail(params.id)
    await blog.load('tags')
    await blog.related('tags').detach() // detach all tags
    await blog.delete()

    return response.redirect().toPath(`/blog`)
  }
}
