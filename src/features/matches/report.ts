import { replay } from './engine.js'
import { attackLabels, disciplineLabels, disciplines, scale, type Discipline, type MatchDoc } from './model.js'
import { grey, ink, line, Pdf } from './pdf.js'
import { attackSummary, chronological, formatPercent, formatSigned, playerSummary, progression, rallySummary, ratings, record, sampleLabel, teamSummary, type Rating, type Summary } from './stats.js'

const left = 42
const right = 553
const brand: [number, number, number] = [0.15, 0.45, 0.28]
const brandSoft: [number, number, number] = [0.86, 0.93, 0.89]
const dateText = (date: string) => date.split('-').reverse().join('.')
const shortNames: Record<Discipline, string> = { serve: 'Aufschlag', block: 'Block', reception: 'Annahme', set: 'Zuspiel', attack: 'Angriff' }

class Layout {
  y = 0
  readonly pdf = new Pdf()
  title = ''
  subtitle = ''

  page(title = this.title, subtitle = this.subtitle) {
    this.title = title
    this.subtitle = subtitle
    this.pdf.addPage()
    this.pdf.rect(0, 0, this.pdf.width, 7, brand)
    this.pdf.text('VOLLEYBALL PERFORMANCE', left, 32, { size: 8, bold: true, color: brand })
    this.pdf.text(title, left, 54, { size: 18, bold: true, max: right - left })
    this.pdf.text(subtitle, left, 70, { size: 9, color: grey, max: right - left })
    this.pdf.polyline([[left, 80], [right, 80]], line)
    this.y = 100
  }
  need(space: number) { if (this.y + space > 800) this.page() }
  heading(value: string, space = 60) {
    this.need(space)
    this.y += 6
    this.pdf.text(value, left, this.y, { size: 12, bold: true })
    this.y += 14
  }
  table(columns: { title: string; width: number; right?: boolean }[], rows: string[][]) {
    const draw = (cells: string[], header: boolean) => {
      let x = left
      cells.forEach((cell, index) => {
        const column = columns[index]
        this.pdf.text(cell, column.right ? x + column.width - 4 : x + 4, this.y, {
          size: header ? 8 : 9, bold: header, color: header ? grey : ink, align: column.right ? 'right' : 'left', max: column.width - 6,
        })
        x += column.width
      })
      this.pdf.polyline([[left, this.y + 5], [x, this.y + 5]], line, { width: 0.5 })
      this.y += 17
    }
    const headings = columns.map(column => column.title)
    this.need(34)
    draw(headings, true)
    for (const row of rows) {
      if (this.y > 800) { this.page(); draw(headings, true) }
      draw(row, false)
    }
    this.y += 6
  }
  tiles(items: { label: string; value: string; hint?: string }[]) {
    this.need(62)
    const w = (right - left - (items.length - 1) * 8) / items.length
    items.forEach((item, index) => {
      const x = left + index * (w + 8)
      this.pdf.rect(x, this.y - 8, w, 54, brandSoft)
      this.pdf.text(item.label, x + 8, this.y + 5, { size: 8, color: grey, max: w - 14 })
      this.pdf.text(item.value, x + 8, this.y + 27, { size: 17, bold: true, max: w - 14 })
      if (item.hint) this.pdf.text(item.hint, x + 8, this.y + 40, { size: 7, color: grey, max: w - 14 })
    })
    this.y += 62
  }
  radar(summary: Summary) {
    this.need(205)
    const cx = this.pdf.width / 2
    const cy = this.y + 95
    const radius = 70
    const at = (index: number, value: number): [number, number] => {
      const angle = -Math.PI / 2 + index * 2 * Math.PI / 5
      return [cx + Math.cos(angle) * radius * value / 100, cy + Math.sin(angle) * radius * value / 100]
    }
    for (const ring of [25, 50, 75, 100]) this.pdf.polyline(disciplines.map((_, i) => at(i, ring)), line, { close: true, width: 0.5 })
    const values = disciplines.map(key => summary.byDiscipline[key].performance)
    // Fehlende Disziplinen werden nicht als 0 gezeichnet.
    const known = values.flatMap((value, i) => value === null ? [] : [at(i, value)])
    if (known.length > 2) this.pdf.polyline(known, brand, { close: true, width: 1.6, fill: brandSoft })
    values.forEach((value, i) => {
      if (value !== null) { const [x, y] = at(i, value); this.pdf.rect(x - 2, y - 2, 4, 4, brand) }
      const [x, y] = at(i, 124)
      this.pdf.text(`${shortNames[disciplines[i]]} ${formatPercent(value)}`, x, y + 3, { size: 8.5, align: 'center' })
    })
    this.y += 200
  }
  disciplineTable(summary: Summary) {
    this.table(
      [{ title: 'Disziplin', width: 105 }, { title: 'Aktionen', width: 52, right: true }, { title: 'Leistung', width: 56, right: true },
        { title: 'Positiv', width: 52, right: true }, { title: 'Fehler', width: 50, right: true }, { title: 'Punktquote', width: 66, right: true },
        { title: 'Effizienz', width: 56, right: true }, { title: 'Basis', width: 74 }],
      disciplines.map(key => {
        const stats = summary.byDiscipline[key]
        return [disciplineLabels[key], String(stats.n), formatPercent(stats.performance), formatPercent(stats.positive), formatPercent(stats.errorRate),
          formatPercent(stats.pointRate), formatSigned(stats.efficiency), sampleLabel(stats.n).replace(' Stichprobe', '')]
      }))
  }
  distribution(summary: Summary) {
    this.heading('Bewertungsverteilung', 110)
    this.table(
      [{ title: 'Disziplin', width: 120 }, ...['Fehler', 'Geblockt', 'Schlecht', 'Gut', 'Sehr gut', 'Ass / Kill / Punkt'].map((title, i) => ({ title, width: i === 5 ? 111 : 56, right: true }))],
      disciplines.map(key => [disciplineLabels[key], ...(['error', 'blocked', 'bad', 'good', 'very', 'max'] as const).map(grade =>
        scale[key].some(entry => entry.grade === grade) ? String(summary.byDiscipline[key].counts[grade] ?? 0) : '–')]))
  }
  attacks(rows: Rating[]) {
    const entries = attackSummary(rows).filter(entry => entry.n)
    if (!entries.length) return
    this.heading('Angriffsarten (ältere Erfassung)')
    this.table([{ title: 'Art', width: 150 }, { title: 'Angriffe', width: 80, right: true }, { title: 'Leistung', width: 90, right: true }, { title: 'Punktquote', width: 90, right: true }, { title: 'Effizienz', width: 90, right: true }],
      entries.map(entry => [entry.type ? attackLabels[entry.type] : 'ohne Angabe', String(entry.n), formatPercent(entry.performance), formatPercent(entry.pointRate), formatSigned(entry.efficiency)]))
  }
  finish(name: string) {
    return this.pdf.build(name)
  }
}

function results(layout: Layout, matches: MatchDoc[]) {
  layout.heading('Spiele')
  layout.table([{ title: 'Datum', width: 62 }, { title: 'Gegner', width: 175 }, { title: 'Sätze', width: 45, right: true }, { title: 'Satzergebnisse', width: 175 }, { title: 'Status', width: 54 }],
    matches.map(match => {
      const state = replay(match)
      return [dateText(match.date), match.opponentName, `${state.setsWon.us}:${state.setsWon.them}`,
        state.sets.map(set => `${set.score.us}:${set.score.them}`).join('  '), state.status !== 'finished' ? 'läuft' : state.incomplete ? 'unvollst.' : 'beendet']
    }))
}

const period = (matches: MatchDoc[]) => {
  const dates = matches.map(match => match.date).sort()
  return dates.length === 0 ? '' : dates[0] === dates.at(-1) ? dateText(dates[0]) : `${dateText(dates[0])} – ${dateText(dates.at(-1)!)}`
}

export function teamReport(input: MatchDoc[], title: string) {
  const matches = chronological(input)
  const rows = matches.flatMap(match => ratings(match))
  const summary = teamSummary(rows)
  const balance = record(matches)
  const rally = rallySummary(matches)
  const layout = new Layout()
  layout.page(`Mannschaftsbericht · ${title}`, `${matches[0]?.teamName ?? ''} · ${period(matches)} · ${matches.length} Spiel(e) · ${rows.length} Ballkontakte`)
  layout.tiles([
    { label: 'Teamperformance', value: formatPercent(summary.performance), hint: summary.missing.length ? `${summary.missing.length} Disziplin(en) ohne Daten` : sampleLabel(summary.n) },
    { label: 'Positivquote', value: formatPercent(summary.positive), hint: `${summary.n} Aktionen` },
    { label: 'Sätze', value: `${balance.sets.us}:${balance.sets.them}`, hint: balance.winRate === null ? '' : `Siegquote ${formatPercent(balance.winRate)}` },
    { label: 'Aufschlag-Punktquote', value: formatPercent(rally.serving.rate), hint: `${rally.serving.n} Ballwechsel` },
    { label: 'Annahme-Punktquote', value: formatPercent(rally.receiving.rate), hint: `${rally.receiving.n} Ballwechsel` },
  ])
  results(layout, matches)
  layout.heading('Leistungsprofil', 230)
  layout.radar(summary)
  layout.disciplineTable(summary)
  layout.distribution(summary)
  layout.attacks(rows)
  layout.heading('Spielerinnen und Spieler', 80)
  const players = new Map(matches.flatMap(match => match.players).map(player => [player.id, player]))
  layout.table([{ title: 'Name', width: 150 }, { title: 'Rolle', width: 40 }, { title: 'Gesamt', width: 51, right: true }, { title: 'Akt.', width: 35, right: true },
    ...disciplines.map(key => ({ title: shortNames[key], width: 47, right: true }))],
    [...players.values()].map(player => ({ player, summary: playerSummary(rows.filter(row => row.playerId === player.id)) }))
      .filter(entry => entry.summary.n).sort((a, b) => (b.summary.performance ?? -1) - (a.summary.performance ?? -1))
      .map(({ player, summary: own }) => [player.name, own.role ?? 'div.', formatPercent(own.performance), String(own.n),
        ...disciplines.map(key => formatPercent(own.byDiscipline[key].performance))]))
  if (matches.length > 1) {
    layout.heading('Leistungsentwicklung (je Spiel und kumuliert)')
    layout.table([{ title: 'Spiel', width: 200 }, { title: 'Aktionen', width: 70, right: true }, { title: 'Spielwert', width: 100, right: true }, { title: 'Kumuliert', width: 100, right: true }],
      progression(matches).map(entry => [`${dateText(entry.match.date)} · ${entry.label}`, String(entry.single.n), formatPercent(entry.single.performance), formatPercent(entry.cumulative.performance)]))
  }
  return layout.finish(`Mannschaftsbericht ${title}`)
}

export function playerReport(input: MatchDoc[], title: string, playerIds: string[]) {
  const matches = chronological(input)
  const players = new Map(matches.flatMap(match => match.players).map(player => [player.id, player]))
  const layout = new Layout()
  for (const id of playerIds) {
    const player = players.get(id)
    if (!player) continue
    // Persönliche Berichte enthalten ausschließlich eigene Werte.
    const rows = matches.flatMap(match => ratings(match)).filter(row => row.playerId === id)
    const summary = playerSummary(rows)
    const own = matches.filter(match => match.players.some(entry => entry.id === id))
    layout.page(`${player.name} · ${title}`, `Spielerbericht · ${player.jersey ? 'Nr. ' + player.jersey + ' · ' : ''}${summary.role ?? player.role} · ${period(own)} · ${own.length} Spiel(e)`)
    layout.tiles([
      { label: 'Gesamtperformance', value: formatPercent(summary.performance), hint: summary.note || (summary.missing.length ? `${summary.missing.length} Disziplin(en) ohne Daten` : 'positionsgewichtet') },
      { label: 'Positivquote', value: formatPercent(summary.positive), hint: '' },
      { label: 'Ballkontakte', value: String(summary.n), hint: sampleLabel(summary.n) },
      { label: 'Direkte Punkte', value: String(['serve', 'block', 'attack'].reduce((sum, key) => sum + (summary.byDiscipline[key as Discipline].counts.max ?? 0), 0)), hint: 'Ass, Killblock, Angriff' },
    ])
    layout.heading('Leistungsprofil', 230)
    layout.radar(summary)
    layout.disciplineTable(summary)
    layout.distribution(summary)
    layout.attacks(rows)
    layout.heading('Verlauf über die Spiele', 70)
    layout.table([{ title: 'Spiel', width: 150 }, { title: 'Akt.', width: 36, right: true }, { title: 'Spielwert', width: 60, right: true }, { title: 'Kumuliert', width: 60, right: true },
      ...['Aufs.', 'Block', 'Ann.', 'Zusp.', 'Angr.'].map(title => ({ title, width: 41, right: true }))],
      progression(own, id).map(entry => [`${dateText(entry.match.date)} · ${entry.label}`, String(entry.single.n), formatPercent(entry.single.performance),
        formatPercent(entry.cumulative.performance), ...disciplines.map(key => formatPercent(entry.single.byDiscipline[key].performance).replace(' %', ''))]))
  }
  return layout.finish(`Spielerbericht ${title}`)
}

export const reportFileName = (matches: MatchDoc[], title: string, who: string) =>
  [chronological(matches)[0]?.date ?? '', title, who].map(part => part.normalize('NFKC').replace(/[^\p{L}\p{N}-]+/gu, '-').replace(/^-|-$/g, '')).filter(Boolean).join('_') + '.pdf'
