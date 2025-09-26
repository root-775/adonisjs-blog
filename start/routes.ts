/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
const HomeController = () => import('#controllers/home_controller')
const AuthController = () => import('#controllers/auth_controller')
const BlogController = () => import('#controllers/blog_controller')
const CategoryController = () => import('#controllers/categories_controller')
const TagController = () => import('#controllers/tags_controller')
const ProfileController = () => import('#controllers/profiles_controller')

// router.on('/').renderInertia('home')
router.get('/', [HomeController, 'index'])
router.get('/blogs/:slug', [HomeController, 'blogDetails'])
router.get('register', [AuthController, 'register'])
router.post('register', [AuthController, 'registerPost'])
router.get('login', [AuthController, 'login'])
router.post('login', [AuthController, 'loginPost'])
router.get('forgot-password', [AuthController, 'forgotPassword'])
router.post('forgot-password', [AuthController, 'forgotPasswordPost'])

router
  .group(() => {
    router.get('dashboard', [ProfileController, 'dashboard'])
    // blog
    router
      .group(() => {
        router.get('/', [BlogController, 'index'])
        router.get('create', [BlogController, 'create'])
        router.post('create', [BlogController, 'store'])
        router.get('/:id/edit/', [BlogController, 'edit'])
        router.put('/:id/update', [BlogController, 'update'])
        router.delete('/:id/delete', [BlogController, 'destroy'])
      })
      .prefix('/blog')

    router
      .group(() => {
        router.get('/', [CategoryController, 'index']).as('categories.index')
        router.post('create', [CategoryController, 'store'])
        router.put('/update/:id', [CategoryController, 'update'])
        router.delete('/delete/:id', [CategoryController, 'destroy'])
      })
      .prefix('/categories')

    router
      .group(() => {
        router.get('/', [TagController, 'index'])
        router.post('create', [TagController, 'store'])
        router.put('/update/:id', [TagController, 'update'])
        router.delete('/delete/:id', [TagController, 'destroy'])
      })
      .prefix('/tags')

    router
      .group(() => {
        router.get('/profile', [ProfileController, 'profile'])
        router.put('/profile/:id', [ProfileController, 'update'])
        router.get('/logout', [ProfileController, 'logout'])
      })
      .prefix('/user')
  })
  .use(middleware.auth())
