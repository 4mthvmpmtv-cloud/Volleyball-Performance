// Kleiner Vektor-PDF-Schreiber (A4, Helvetica, WinAnsi). Funktioniert offline und ohne Zusatzpaket.

const width = 595.28
const height = 841.89
type Color = [number, number, number]
export const ink: Color = [0.09, 0.13, 0.12]
export const grey: Color = [0.42, 0.46, 0.45]
export const line: Color = [0.82, 0.85, 0.84]

// Helvetica-Zeichenbreiten für ASCII 32..126 (Einheiten je 1000)
const widths = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015,
  667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333,
  556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584]
const special: Record<string, number> = { '€': 128, '‚': 130, '„': 132, '…': 133, 'Š': 138, 'Œ': 140, 'Ž': 142, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '–': 150, '—': 151, 'š': 154, 'œ': 156, 'ž': 158, 'Ÿ': 159 }

function code(char: string) {
  const point = char.codePointAt(0)!
  if ((point >= 32 && point <= 126) || (point >= 160 && point <= 255)) return point
  if (special[char]) return special[char]
  // Namen mit weiteren diakritischen Zeichen lesbar halten.
  const plain = char.normalize('NFKD').replace(/[̀-ͯ]/g, '').replace('ł', 'l').replace('Ł', 'L').replace('đ', 'd')
  const fallback = plain.codePointAt(0) ?? 63
  return fallback >= 32 && fallback <= 126 ? fallback : 63
}

export function textWidth(text: string, size: number) {
  let total = 0
  for (const char of text) total += widths[code(char) - 32] ?? 556
  return total * size / 1000
}

const n = (value: number) => Number(value.toFixed(2)).toString()
const rgb = (color: Color) => color.map(n).join(' ')

export class Pdf {
  readonly width = width
  readonly height = height
  private pages: string[][] = []

  addPage() { this.pages.push([]) }
  get pageCount() { return this.pages.length }
  private put(command: string) {
    if (!this.pages.length) this.addPage()
    this.pages.at(-1)!.push(command)
  }

  // Koordinaten von oben links.
  text(value: string, x: number, y: number, options: { size?: number; bold?: boolean; color?: Color; align?: 'left' | 'right' | 'center'; max?: number } = {}) {
    const { size = 10, bold = false, color = ink, align = 'left', max } = options
    let shown = value
    const factor = bold ? 1.06 : 1
    if (max !== undefined && textWidth(shown, size) * factor > max) {
      while (shown && textWidth(shown + '…', size) * factor > max) shown = shown.slice(0, -1)
      shown += '…'
    }
    const length = textWidth(shown, size) * factor
    const left = align === 'right' ? x - length : align === 'center' ? x - length / 2 : x
    let escaped = ''
    for (const char of shown) {
      const byte = code(char)
      escaped += byte === 40 || byte === 41 || byte === 92 ? '\\' + String.fromCharCode(byte)
        : byte > 126 ? '\\' + byte.toString(8).padStart(3, '0') : String.fromCharCode(byte)
    }
    this.put(`BT /${bold ? 'B' : 'R'} ${n(size)} Tf ${rgb(color)} rg ${n(left)} ${n(height - y)} Td (${escaped}) Tj ET`)
  }
  rect(x: number, y: number, w: number, h: number, color: Color) {
    this.put(`${rgb(color)} rg ${n(x)} ${n(height - y - h)} ${n(w)} ${n(h)} re f`)
  }
  polyline(points: [number, number][], color: Color, options: { close?: boolean; width?: number; fill?: Color } = {}) {
    if (!points.length) return
    const path = points.map(([x, y], index) => `${n(x)} ${n(height - y)} ${index ? 'l' : 'm'}`).join(' ')
    const fill = options.fill ? `${rgb(options.fill)} rg ` : ''
    const paint = options.close ? (options.fill ? 'h B' : 'h S') : 'S'
    this.put(`${fill}${rgb(color)} RG ${n(options.width ?? 0.8)} w ${path} ${paint}`)
  }

  build(title: string): Uint8Array<ArrayBuffer> {
    if (!this.pages.length) this.addPage()
    const objects: string[] = []
    const add = (body: string) => objects.push(body)
    add('<< /Type /Catalog /Pages 2 0 R >>')
    add('') // Seitenbaum, unten gefüllt
    add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
    add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')
    const safeTitle = [...title].map(char => code(char) > 126 || '()\\'.includes(char) ? '_' : char).join('')
    add(`<< /Title (${safeTitle}) /Producer (Volleyball Performance) >>`)
    const kids: string[] = []
    for (const page of this.pages) {
      const content = page.join('\n')
      const pageNumber = objects.length + 1
      kids.push(`${pageNumber} 0 R`)
      add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${width} ${height}] /Resources << /Font << /R 3 0 R /B 4 0 R >> >> /Contents ${pageNumber + 1} 0 R >>`)
      add(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`)
    }
    objects[1] = `<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${kids.length} >>`
    let output = '%PDF-1.4\n'
    const offsets = objects.map((body, index) => {
      const offset = output.length
      output += `${index + 1} 0 obj\n${body}\nendobj\n`
      return offset
    })
    const xref = output.length
    output += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
    output += offsets.map(offset => String(offset).padStart(10, '0') + ' 00000 n \n').join('')
    output += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${xref}\n%%EOF\n`
    // Inhalt ist durchgehend ASCII, Zeichenpositionen entsprechen Byte-Positionen.
    return Uint8Array.from(output, char => char.charCodeAt(0))
  }
}
