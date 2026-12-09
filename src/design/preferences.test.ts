import { beforeEach, describe, expect, it } from 'vitest'
import { areaMode, decodeAppearance, defaults, isColor, readAppearance, resolveBackdrop, sceneBackdrop, storageKey } from './preferences'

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
  it('keeps the previous global background as default for every area', () => {
    const legacy = decodeAppearance('{"scene":"attack","backgroundBlur":4,"backgroundDim":20}')
    expect(legacy.areas).toEqual({})
    for (const area of ['dashboard', 'matches', 'setup', 'tournament', 'archive', 'analysis', 'team', 'settings'] as const) {
      expect(areaMode(legacy, area)).toBe('default')
      expect(resolveBackdrop(legacy, area)).toMatchObject({ scene: 'attack', blur: 4, dim: 20 })
    }
  })
  it('keeps the live match neutral until an image is chosen explicitly', () => {
    const base = { ...defaults, scene: 'arena' as const }
    expect(resolveBackdrop(base, 'live')).toBeNull()
    expect(resolveBackdrop({ ...base, areas: { live: { mode: 'default', ...sceneBackdrop('neutral') } } }, 'live')).toMatchObject({ scene: 'arena' })
    expect(resolveBackdrop({ ...base, areas: { live: { mode: 'image', ...sceneBackdrop('hall') } } }, 'live')).toMatchObject({ scene: 'hall' })
  })
  it('resolves each area independently', () => {
    const value = { ...defaults, areas: { team: { mode: 'image' as const, ...sceneBackdrop('training') }, archive: { mode: 'off' as const, ...sceneBackdrop('hall') } } }
    expect(resolveBackdrop(value, 'team')).toMatchObject({ scene: 'training' })
    expect(resolveBackdrop(value, 'archive')).toBeNull()
    expect(resolveBackdrop(value, 'dashboard')).toMatchObject({ scene: defaults.scene })
    expect(resolveBackdrop({ ...value, scene: 'neutral' }, 'matches')).toBeNull()
  })
  it('validates stored area settings', () => {
    const raw = JSON.stringify({ areas: { team: { mode: 'image', scene: 'attack', blur: 99, dim: -4, x: 300, y: 5, zoom: 10 }, bogus: { mode: 'image' }, live: 'x', setup: { mode: 'nope', scene: 'nope' } } })
    expect(decodeAppearance(raw).areas).toEqual({
      team: { mode: 'image', scene: 'attack', blur: 16, dim: 0, x: 100, y: 5, zoom: 100 },
      setup: { mode: 'default', scene: 'neutral', blur: 2, dim: 8, x: 50, y: 50, zoom: 100 },
    })
  })
})
