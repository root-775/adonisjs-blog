import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'blogs'

  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.string('slug').nullable().unique().after('title')
    })
  }

  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropColumn('slug') // Rollback
    })
  }
}
