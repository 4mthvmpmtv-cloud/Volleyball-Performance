import { beforeEach, describe, expect, it } from 'vitest'
import { decodeAppearance, defaults, isColor, readAppearance, storageKey } from './preferences'

describe('device appearance', () => {
  beforeEach(() => localStorage.clear())
  it('uses dark defaults for missing, malformed or outdated stored data', () => {
    for (const raw of [null, '', '{', 'true', 'null', '{"theme":"old","glass":8,"accent":4,"reduceMotion":"false"}']) {
      expect(decodeAppearance(raw)).toEqual(defaults)
    }
  })
  it('validates each field independently', () => {
    expect(decodeAppearance('{"theme":"light","glass":"strong","accent":"#ababab","reduceMotion":true}'))
      .toEqual({theme:'light',glass:'strong',accent:'#ABABAB',reduceMotion:true})
    expect(decodeAppearance('{"theme":"system","accent":"var(--x)"}')).toEqual({...defaults,theme:'system'})
    expect(isColor('#fff')).toBe(false)
  })
  it('restores the preference for the current environment', () => {
    localStorage.setItem(storageKey, JSON.stringify({...defaults,theme:'light'}))
    expect(readAppearance().theme).toBe('light')
  })
})
