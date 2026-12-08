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
      .toEqual({...defaults,theme:'light',glass:'strong',accent:'#ABABAB',reduceMotion:true})
    expect(decodeAppearance('{"theme":"system","accent":"var(--x)"}')).toEqual({...defaults,theme:'system'})
    expect(isColor('#fff')).toBe(false)
  })
  it('restores the preference for the current environment', () => {
    localStorage.setItem(storageKey, JSON.stringify({...defaults,theme:'light'}))
    expect(readAppearance().theme).toBe('light')
  })
  it('restores supported scenes and bounds legacy or invalid backdrop settings', () => {
    expect(decodeAppearance('{"scene":"attack","backgroundBlur":4.6,"backgroundDim":90}'))
      .toEqual({...defaults,scene:'attack',backgroundBlur:5,backgroundDim:60,backgroundX:48})
    expect(decodeAppearance('{"scene":"unknown","backgroundBlur":-4,"backgroundDim":"80"}'))
      .toEqual({...defaults,backgroundBlur:0})
    expect(decodeAppearance('{"scene":"neutral","backgroundBlur":1e309,"backgroundDim":0}'))
      .toEqual({...defaults,scene:'neutral',backgroundDim:0,backgroundX:50})
    expect(decodeAppearance('{"backgroundX":140,"backgroundY":-3,"backgroundZoom":20}'))
      .toEqual({...defaults,backgroundX:100,backgroundY:0,backgroundZoom:100})
  })
})
