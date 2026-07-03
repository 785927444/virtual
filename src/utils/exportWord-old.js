import { Document, Packer, Paragraph, TextRun, HeadingLevel, TableOfContents, AlignmentType, BorderStyle, LevelFormat, ImageRun, Table, TableRow, TableCell, WidthType, VerticalAlign } from 'docx'
import { saveAs } from 'file-saver'

const chineseNumbers = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十']

function toChineseNumber(num) {
  if (num <= 20) return chineseNumbers[num - 1]
  return num.toString()
}

function parseHtmlToTextRuns(html, baseOptions = {}) {
  const textRuns = []
  const defaultSize = baseOptions.size || 21
  const defaultFont = '微软雅黑'
  
  try {
    if (typeof html !== 'string' || !html) {
      return [new TextRun({ text: String(html || ''), size: defaultSize, font: defaultFont })]
    }
    
    if (typeof document === 'undefined') {
      return [new TextRun({ text: html.replace(/<[^>]*>/g, ''), size: defaultSize, font: defaultFont })]
    }
    
    const tempDiv = document.createElement('div')
    tempDiv.innerHTML = html
    
    const processNode = (node, styles = {}) => {
      try {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent
          if (text) {
            textRuns.push(new TextRun({
              text: text,
              size: styles.size || defaultSize,
              bold: styles.bold || false,
              italics: styles.italics || false,
              underline: styles.underline ? {} : undefined,
              color: styles.color,
              font: defaultFont
            }))
          }
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const tagName = node.tagName.toLowerCase()
          const newStyles = { ...styles }
          
          switch (tagName) {
            case 'b':
            case 'strong':
              newStyles.bold = true
              break
            case 'i':
            case 'em':
              newStyles.italics = true
              break
            case 'u':
              newStyles.underline = true
              break
            case 'span':
              const style = node.getAttribute('style')
              if (style) {
                const colorMatch = style.match(/color:\s*([#a-zA-Z0-9]+)/)
                if (colorMatch) {
                  newStyles.color = colorMatch[1].replace('#', '')
                }
                const sizeMatch = style.match(/font-size:\s*(\d+)/)
                if (sizeMatch) {
                  newStyles.size = parseInt(sizeMatch[1]) * 2
                }
              }
              break
          }
          
          for (const child of node.childNodes) {
            processNode(child, newStyles)
          }
        }
      } catch (e) {
        console.error('解析节点错误:', e)
      }
    }
    
    for (const child of tempDiv.childNodes) {
      processNode(child, {})
    }
  } catch (e) {
    console.error('HTML解析错误:', e)
  }
  
  return textRuns.length > 0 ? textRuns : [new TextRun({ text: html.replace(/<[^>]*>/g, ''), size: defaultSize, font: defaultFont })]
}

function splitByLineBreaks(text) {
  if (typeof text !== 'string') return [text]
  const parts = text.split(/<br\s*\/?>|\n/gi)
  return parts.filter(part => part.trim() !== '' || parts.length === 1)
}

export async function drawWord(options = {}) {
  const {
    title = '报告标题',
    info = '',
    chapters = [],
    fileName = '报告文档.docx'
  } = options

  const children = []
  const chapterCount = chapters ? chapters.length : 0

  children.push(...createTitle(title))
  children.push(...createTOC())
  children.push(...await createChapters(chapters))
  children.push(...createConclusion(info, chapterCount))

  const doc = new Document({
    numbering: {
      config: [{
        reference: 'chapter-numbering',
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: '%1.',
          alignment: AlignmentType.START,
          style: {
            paragraph: {
              indent: { left: 0, hanging: 360 }
            }
          }
        }, {
          level: 1,
          format: LevelFormat.DECIMAL,
          text: '%1.%2',
          alignment: AlignmentType.START,
          style: {
            paragraph: {
              indent: { left: 360, hanging: 360 }
            }
          }
        }]
      }]
    },
    sections: [{
      properties: {},
      children: children
    }]
  })

  const blob = await Packer.toBlob(doc)
  saveAs(blob, fileName)
}

function createTitle(title) {
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: title,
          bold: true,
          size: 44,
          font: '微软雅黑'
        })
      ]
    }),
    new Paragraph({ text: '' })
  ]
}

function createTOC() {
  return [
    new TableOfContents('目录', {
      hyperlink: true,
      headingStyleRange: '1-3'
    }),
    new Paragraph({
      pageBreakBefore: true,
      children: []
    })
  ]
}

function createConclusion(info, chapterCount) {
  if (!info) return []
  const conclusionIndex = chapterCount + 1
  const result = [
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 240, after: 120 },
      children: [
        new TextRun({
          text: `${conclusionIndex}. 最终结论`,
          bold: true,
          size: 28,
          font: '微软雅黑',
          color: '000000'
        })
      ]
    })
  ]
  
  const paragraphs = splitByLineBreaks(info)
  for (const p of paragraphs) {
    const textRuns = parseHtmlToTextRuns(p)
    result.push(new Paragraph({
      spacing: { line: 240, after: 60 },
      children: textRuns
    }))
  }
  
  return result
}

async function createChapters(chapters) {
  const result = []
  if (!chapters || chapters.length === 0) return result

  for (let index = 0; index < chapters.length; index++) {
    const chapter = chapters[index]
    result.push(new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 240, after: 120 },
      children: [
        new TextRun({
          text: `${index + 1}. ${chapter.title}`,
          bold: true,
          size: 28,
          font: '微软雅黑',
          color: '000000'
        })
      ]
    }))

    if (chapter.content) {
      const contentParagraphs = await createContent(chapter.content)
      result.push(...contentParagraphs)
    }

    if (chapter.children && chapter.children.length > 0) {
      for (let subIndex = 0; subIndex < chapter.children.length; subIndex++) {
        const subChapter = chapter.children[subIndex]
        result.push(new Paragraph({
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 160, after: 80 },
          children: [
            new TextRun({
              text: `${index + 1}.${subIndex + 1} ${subChapter.title}`,
              bold: true,
              size: 24,
              font: '微软雅黑',
              color: '000000'
            })
          ]
        }))

        if (subChapter.content) {
          const contentParagraphs = await createContent(subChapter.content)
          result.push(...contentParagraphs)
        }
      }
    }
  }

  return result
}

function createList(listData) {
  const { content: columns, value: data } = listData
  
  if (!Array.isArray(columns) || !Array.isArray(data)) {
    return new Paragraph({
      spacing: { line: 240, after: 60 },
      children: [new TextRun({ text: '[列表数据格式错误]', size: 21, font: '微软雅黑' })]
    })
  }
  
  const parseWidth = (widthStr) => {
    if (typeof widthStr === 'number') return widthStr
    if (typeof widthStr !== 'string') return Math.round(100 / columns.length)
    
    const percentMatch = widthStr.match(/^(\d+(?:\.\d+)?)%$/)
    if (percentMatch) {
      return parseFloat(percentMatch[1])
    }
    
    if (widthStr.startsWith('w60')) return Math.round(100 / columns.length)
    if (widthStr.startsWith('w50x4')) return 40
    if (widthStr.startsWith('w50x3')) return 25
    if (widthStr.startsWith('w50x2')) return 20
    if (widthStr.startsWith('w50')) return 10
    const num = parseInt(widthStr)
    return isNaN(num) ? Math.round(100 / columns.length) : num
  }
  
  const parseAlign = (alignStr) => {
    if (alignStr === 'center') return AlignmentType.CENTER
    if (alignStr === 'right') return AlignmentType.RIGHT
    return AlignmentType.LEFT
  }
  
  const formatValue = (row, col, index) => {
    if (col.key === '*') return String(index + 1)
    let val = row[col.key]
    if (val === null || val === undefined) return ''
    if (col.type === 'time') {
      const date = new Date(val)
      if (!isNaN(date.getTime())) {
        return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')} ${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}:${String(date.getSeconds()).padStart(2,'0')}`
      }
    }
    return String(val)
  }
  
  const headerRow = new TableRow({
    tableHeader: true,
    children: columns.map(col => new TableCell({
      width: { size: parseWidth(col.width), type: WidthType.PERCENTAGE },
      shading: { fill: 'E8E8E8' },
      verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({
        alignment: parseAlign(col.align),
        children: [new TextRun({ text: col.name || '', bold: true, size: 21, font: '微软雅黑' })]
      })]
    }))
  })
  
  const dataRows = data.map((row, rowIndex) => new TableRow({
    children: columns.map(col => new TableCell({
      width: { size: parseWidth(col.width), type: WidthType.PERCENTAGE },
      verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({
        alignment: parseAlign(col.align),
        children: [new TextRun({ text: formatValue(row, col, rowIndex), size: 21, font: '微软雅黑' })]
      })]
    }))
  }))
  
  return new Table({
    rows: [headerRow, ...dataRows],
    width: { size: 100, type: WidthType.PERCENTAGE }
  })
}

async function createContent(content) {
  const result = []
  
  try {
    if (typeof content === 'string') {
      const paragraphs = splitByLineBreaks(content)
      for (const p of paragraphs) {
        const textRuns = parseHtmlToTextRuns(p)
        result.push(new Paragraph({
          spacing: { line: 240, after: 60 },
          children: textRuns
        }))
      }
    } else if (Array.isArray(content)) {
      for (const item of content) {
        if (item.type === 'text' || !item.type) {
          const textValue = item.value || item.text || ''
          const paragraphs = splitByLineBreaks(textValue)
          for (const p of paragraphs) {
            const textRuns = parseHtmlToTextRuns(p, {
              size: item.size,
              bold: item.bold
            })
            result.push(new Paragraph({
              spacing: { line: 240, after: 60 },
              children: textRuns
            }))
          }
        } else if (item.type === 'image') {
          const imageParagraph = await createImage(item)
          if (imageParagraph) {
            result.push(imageParagraph)
          }
        } else if (item.type === 'svg') {
          const imageParagraph = await createSvgToImage(item)
          if (imageParagraph) {
            result.push(imageParagraph)
          }
        } else if (item.type === 'list') {
          const table = createList(item)
          if (table) {
            result.push(table)
          }
        } else if (item.type === 'line') {
          const imageParagraph = await createImage(item)
          if (imageParagraph) {
            result.push(imageParagraph)
          }
        }
      }
    }
  } catch (e) {
    console.error('创建内容错误:', e)
    result.push(new Paragraph({
      spacing: { line: 240, after: 60 },
      children: [new TextRun({ text: '[内容解析错误]', size: 21, font: '微软雅黑' })]
    }))
  }
  
  return result
}

async function createSvgToImage(svgData) {
  try {
    const svgString = svgData.value
    if (!svgString) {
      throw new Error('SVG内容为空')
    }
    
    const width = svgData.width || 450
    const height = svgData.height || 300
    
    const img = new Image()
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(svgBlob)
    
    const pngBase64 = await new Promise((resolve, reject) => {
      img.onload = () => {
        URL.revokeObjectURL(url)
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('无法获取 canvas context'))
          return
        }
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, width, height)
        ctx.drawImage(img, 0, 0, width, height)
        const dataURL = canvas.toDataURL('image/png')
        resolve(dataURL)
      }
      img.onerror = (e) => {
        URL.revokeObjectURL(url)
        reject(e)
      }
      img.src = url
    })
    
    const base64Data = pngBase64.split(',')[1]
    const imageBuffer = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0))
    
    if (!imageBuffer || imageBuffer.length === 0) {
      throw new Error('图片数据为空')
    }
    
    const imageRun = new ImageRun({
      data: imageBuffer,
      transformation: {
        width: width,
        height: height
      }
    })
    
    return new Paragraph({
      alignment: svgData.alignment || AlignmentType.CENTER,
      spacing: { before: 80, after: 80 },
      children: [imageRun]
    })
  } catch (error) {
    console.error('SVG转换失败:', error)
    return new Paragraph({
      spacing: { line: 240, after: 60 },
      children: [
        new TextRun({
          text: '[SVG图片加载失败]',
          size: 21,
          color: 'FF0000',
          font: '微软雅黑'
        })
      ]
    })
  }
}

async function createImage(imageData) {
  try {
    let imageBuffer = null
    const value = imageData.value
    
    if (!value) {
      throw new Error('图片值为空')
    }
    
    if (typeof value === 'string') {
      if (value.startsWith('data:')) {
        const base64Data = value.split(',')[1]
        if (!base64Data) throw new Error('Base64数据为空')
        imageBuffer = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0))
      } else if (value.startsWith('http://') || value.startsWith('https://')) {
        const response = await fetch(value)
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
        const blob = await response.blob()
        const arrayBuffer = await blob.arrayBuffer()
        imageBuffer = new Uint8Array(arrayBuffer)
      } else if (value.startsWith('/') || value.startsWith('./') || value.startsWith('../')) {
        const response = await fetch(value)
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
        const blob = await response.blob()
        const arrayBuffer = await blob.arrayBuffer()
        imageBuffer = new Uint8Array(arrayBuffer)
      } else {
        const base64Data = value
        try {
          imageBuffer = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0))
        } catch (e) {
          const response = await fetch(value)
          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
          const blob = await response.blob()
          const arrayBuffer = await blob.arrayBuffer()
          imageBuffer = new Uint8Array(arrayBuffer)
        }
      }
    }
    
    if (!imageBuffer || imageBuffer.length === 0) {
      throw new Error('图片数据为空')
    }
    
    const pageContentWidth = 602
    let width = imageData.width || 400
    let height = imageData.height || 300
    let autoHeight = false
    
    if (typeof width === 'string' && width.includes('%')) {
      const percent = parseInt(width) / 100
      width = Math.floor(pageContentWidth * percent)
      autoHeight = true
    }
    
    if (typeof height === 'string') {
      if (height.includes('%')) {
        autoHeight = true
      } else {
        height = parseInt(height)
      }
    }
    
    width = Math.max(50, Number(width) || 400)
    
    if (autoHeight || !height) {
      try {
        const pngWidth = (imageBuffer[16] << 24 | imageBuffer[17] << 16 | imageBuffer[18] << 8 | imageBuffer[19]) >>> 0
        const pngHeight = (imageBuffer[20] << 24 | imageBuffer[21] << 16 | imageBuffer[22] << 8 | imageBuffer[23]) >>> 0
        if (pngWidth > 0 && pngHeight > 0) {
          height = Math.round(width * pngHeight / pngWidth)
        } else {
          height = 300
        }
      } catch (e) {
        height = 300
      }
    }
    
    height = Math.max(50, Number(height) || 300)
    
    const imageRun = new ImageRun({
      data: imageBuffer,
      transformation: {
        width: width,
        height: height
      }
    })
    
    return new Paragraph({
      alignment: imageData.alignment || AlignmentType.CENTER,
      spacing: { before: 80, after: 80 },
      children: [imageRun]
    })
  } catch (error) {
    console.error('图片加载失败:', error)
    return new Paragraph({
      spacing: { line: 240, after: 60 },
      children: [
        new TextRun({
          text: '[图片加载失败]',
          size: 21,
          color: 'FF0000',
          font: '微软雅黑'
        })
      ]
    })
  }
}

export function createParagraph(text, options = {}) {
  const { bold = false, size = 21, alignment = AlignmentType.LEFT } = options
  return new Paragraph({
    alignment,
    spacing: { line: 240, after: 60 },
    children: [
      new TextRun({
        text,
        bold,
        size,
        font: '微软雅黑'
      })
    ]
  })
}

export function createHeading(text, level = HeadingLevel.HEADING_1) {
  return new Paragraph({
    heading: level,
    children: [
      new TextRun({
        text,
        bold: true,
        font: '微软雅黑',
        color: '000000'
      })
    ]
  })
}
