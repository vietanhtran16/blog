import { describe, expect, it } from 'vitest'
import { BLOG_TITLE } from './site'

describe('blog metadata', () => {
  it('preserves the current blog title', () => {
    expect(BLOG_TITLE).toBe('Blog by Viet Anh Tran')
  })
})
