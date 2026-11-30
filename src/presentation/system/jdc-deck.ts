import manuscript from './jdc-batdam.txt?raw'

function field(block: string, label: string) {
  const lines = block.split('\n')
  const index = lines.indexOf(label)
  if (index < 0) return ''
  const values: string[] = []
  for (const line of lines.slice(index + 1)) {
    if (!line.startsWith('  ')) break
    values.push(line.trim())
  }
  return values.join('\n')
}

const source = manuscript.replace(/\r/g, '')
const chapterPattern = /^(\d{2})장  (.+?) · (.+)$/gm
const chapters = [...source.matchAll(chapterPattern)]
const chapterSlides = chapters.flatMap(([_, chapter, layer, subject], i) => {
  const section = source.slice(chapters[i].index, chapters[i + 1]?.index)
  const headings = [...section.matchAll(/^\[(\d\d-\d\d)\] (.+)$/gm)]
  return headings.map(([_, id, heading], j) => {
    const raw = section.slice(headings[j].index, headings[j + 1]?.index).replace(/\n━+[\s\S]*$/, '').trim()
    const parts = [...raw.matchAll(/^  \d+\. (.+)\n화면 문구$/gm)]
    const items = parts.map(([_, label], k) => {
      const block = raw.slice(parts[k].index, parts[k + 1]?.index)
      const phrases = field(block, '장표용 구절').split('\n').filter(Boolean).map(s => s.replace(/^- /, ''))
      return { label: label.replace(/^\d+\. /, ''), phrases, emphasis: field(block, '강조 구절') }
    })
    const mode = !j ? 'cover' : id === '03-02' ? 'tracks' : id === '01-03' ? 'compare'
      : parts[0]?.[1].startsWith('1. ') || ['01-02','03-06'].includes(id) ? 'flow'
      : ['01-05','02-03','03-04'].includes(id) ? 'ledger' : 'atlas'
    return {id, chapter, layer, subject, mode, title:heading.replace(/\s*\(간지\)$/, ''),
      subtitle:field(raw,'부제'), topic:field(raw,'세부 주제'), conclusion:field(raw,'결론'), items, raw}
  })
})


export const agenda = [
  ['밑돌','사업의 이해'], ['밑돌','제안 개요'], ['1켜','사업수행·일정'],
  ['2켜','인사제도 컨설팅'], ['3켜','데이터 이관'], ['4켜','인사포털 구축'],
  ['5켜','통합성과관리'], ['6켜','사업관리·검증'], ['갓돌','마무리'],
]
const opening = [
  {id:'opening',mode:'opening',title:'제주 밭담',raw:'JDC 인사포털·통합성과관리시스템 제안발표'},
  {id:'agenda',mode:'agenda',title:'전체 목차',raw:agenda.map(([layer,name],i)=>String(i+1).padStart(2,'0')+'장  '+layer+' · '+name).join('\n')},
].map(page=>({...page,chapter:'00',subject:'발표 안내',layer:'',subtitle:'',topic:'',conclusion:'',items:[]}))
export const deck = [...opening,...chapterSlides]
