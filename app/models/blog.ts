import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, manyToMany } from '@adonisjs/lucid/orm'
import type { ManyToMany, BelongsTo } from '@adonisjs/lucid/types/relations'
import Category from '#models/category'
import Tag from '#models/tag'

export default class Blog extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare title: string

  @column()
  declare slug: string

  @column()
  declare content: string

  @column()
  declare featuredImage: string | null

  @column()
  declare published: boolean

  @column()
  declare categoryId: number | null

  @column()
  declare excerpt: string | null

  @column()
  declare metaTitle: string | null

  @column()
  declare metaDescription: string | null

  // 🔗 Relationships
  @belongsTo(() => Category)
  declare category: BelongsTo<typeof Category>

  @manyToMany(() => Tag, {
    pivotTable: 'blog_tags',
  })
  declare tags: ManyToMany<typeof Tag>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
