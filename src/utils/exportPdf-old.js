import { saveAs } from 'file-saver'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function drawPdf(options = {}, sourceEl = null, pdfWidthMm = 190, singlePage = false) {
  const {
    title = '报告标题',
    info = '',
    chapters = [],
    fileName = '报告文档.pdf'
  } = options

  const container = document.createElement('div')
  Object.assign(container.style, {
    position: 'absolute',
    left: '-9999px',
    top: '0px',
    backgroundColor: '#ffffff',
    fontFamily: "'微软雅黑', 'SimHei', sans-serif",
    fontSize: '14px',
    lineHeight: '1.8',
    color: '#333',
    padding: '20px',
    width: '800px'
  })
  document.body.appendChild(container)

  try {
    await new Promise(resolve => setTimeout(resolve, 300))

    let canvas
    if (sourceEl) {
      const targetWidth = pdfWidthMm * 3.78
      canvas = await html2canvas(sourceEl, {
        // scale: 2,
        useCORS: true,
        backgroundColor: '#2d2d2d',
        logging: false,
        allowTaint: true,
        foreignObjectRendering: false,
        width: targetWidth,
        onclone: (clonedDoc, clonedEl) => {
          clonedEl.style.position = 'fixed'
          clonedEl.style.left = '0'
          clonedEl.style.top = '0'
          clonedEl.style.overflow = 'visible'
          clonedEl.style.maxHeight = 'none'
          clonedEl.style.overflowWrap = 'break-word'
          clonedEl.style.wordBreak = 'break-all'
          clonedEl.style.whiteSpace = 'pre-wrap'
          clonedEl.style.width = (targetWidth - 15) + 'px'
          clonedEl.style.padding = '10px 0 0 15px'
          clonedEl.style.boxSizing = 'border-box'
          clonedEl.style.zIndex = '99999'
          let parent = clonedEl.parentElement
          while (parent && parent !== clonedDoc.body) {
            parent.style.overflow = 'visible'
            parent.style.maxHeight = 'none'
            parent.style.height = 'auto'
            parent = parent.parentElement
          }
          if (clonedDoc.body) {
            clonedDoc.body.style.overflow = 'visible'
          }
        }
      })
      console.log("canvas1---", canvas)
    } else {
      const html = buildHtml({ title, info, chapters })
      container.innerHTML = html
      await new Promise(resolve => setTimeout(resolve, 500))
      canvas = await html2canvas(container, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        allowTaint: true
      })
    }

    const imgData = canvas.toDataURL('image/jpeg', 0.95)
    const scaleFactor = canvas.width / pdfWidthMm

    if (singlePage) {
      const pdfWidth = canvas.width / scaleFactor
      const pdfHeight = canvas.height / scaleFactor
      const pdf = new jsPDF('p', 'mm', [pdfWidth, pdfHeight])
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight)
      const blob = pdf.output('blob')
      saveAs(blob, fileName)
    } else {
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pageHeight = pdf.internal.pageSize.getHeight()
      const margin = 10
      const imgWidth = pdfWidthMm
      const pageHeightPx = (pageHeight - margin * 2) * scaleFactor
      const lineHeightPx = Math.round(pageHeightPx / 44)
      let yOffset = 0

      while (yOffset < canvas.height) {
        let sliceHeight = Math.min(pageHeightPx, canvas.height - yOffset)
        sliceHeight = Math.floor(sliceHeight / lineHeightPx) * lineHeightPx
        if (sliceHeight === 0) sliceHeight = lineHeightPx
        const sliceCanvas = document.createElement('canvas')
        sliceCanvas.width = canvas.width
        sliceCanvas.height = sliceHeight
        const ctx = sliceCanvas.getContext('2d')
        ctx.drawImage(canvas, 0, yOffset, canvas.width, sliceHeight, 0, 0, canvas.width, sliceHeight)
        const sliceImgData = sliceCanvas.toDataURL('image/jpeg', 0.95)
        const sliceHeightMm = sliceHeight / scaleFactor
        pdf.addImage(sliceImgData, 'JPEG', margin, margin, imgWidth, sliceHeightMm)
        yOffset += sliceHeight
        if (yOffset < canvas.height) {
          pdf.addPage()
        }
      }

      const blob = pdf.output('blob')
      saveAs(blob, fileName)
    }
  } finally {
    document.body.removeChild(container)
  }
}

export async function drawPdfValue(options = {}, content = '') {
  const {
    title = '报告标题',
    fileName = '报告文档.pdf'
  } = options

  const { default: jsPDF } = await import('jspdf')
  const pdf = new jsPDF('p', 'mm', 'a4')
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 10
  const innerPadding = 8
  const lineHeight = 6
  const fontSize = 9
  const textHeight = 4
  const contentTop = margin + innerPadding
  const contentBottom = pageHeight - margin - textHeight

  const plainText = content.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')
  const lines = plainText.split('\n')

  pdf.setFillColor(0x2d, 0x2d, 0x2d)
  pdf.rect(margin, margin, pageWidth - margin * 2, pageHeight - margin * 2, 'F')

  pdf.setFontSize(fontSize)
  pdf.setFont('courier')
  pdf.setTextColor(255, 255, 255)

  let yOffset = contentTop
  const maxCharsPerLine = 85
  const timestampRegex = /^\[\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}\.\d{3}\]\s*(?:\[send\]|\[receive\])/

  const checkPageBreak = () => {
    if (yOffset > contentBottom) {
      pdf.addPage()
      pdf.setFillColor(0x2d, 0x2d, 0x2d)
      pdf.rect(margin, margin, pageWidth - margin * 2, pageHeight - margin * 2, 'F')
      pdf.setTextColor(255, 255, 255)
      yOffset = contentTop
    }
  }

  const drawText = (text, x) => {
    checkPageBreak()
    pdf.text(text, x, yOffset)
    yOffset += lineHeight
  }

  for (const line of lines) {
    const lineTrimmed = line.trim()
    if (!lineTrimmed) {
      yOffset += lineHeight * 0.5
      continue
    }
    const timestampMatch = lineTrimmed.match(timestampRegex)
    if (timestampMatch) {
      const prefix = timestampMatch[0]
      const afterPrefix = lineTrimmed.slice(prefix.length)
      const jsonStartIndex = afterPrefix.search(/\S/)
      const rest = afterPrefix.slice(jsonStartIndex)
      drawText(prefix, margin + innerPadding)
      if (rest) {
        const jsonLines = rest.split('\n')
        for (const jsonLine of jsonLines) {
          const jsonTrimmed = jsonLine.trim()
          if (!jsonTrimmed) continue
          if (jsonTrimmed.length <= maxCharsPerLine) {
            drawText(jsonTrimmed, margin + innerPadding)
          } else {
            for (let i = 0; i < jsonTrimmed.length; i += maxCharsPerLine) {
              const slice = jsonTrimmed.slice(i, i + maxCharsPerLine)
              drawText(slice, margin + innerPadding)
            }
          }
        }
      }
    } else {
      if (lineTrimmed.length <= maxCharsPerLine) {
        drawText(lineTrimmed, margin + innerPadding)
      } else {
        for (let i = 0; i < lineTrimmed.length; i += maxCharsPerLine) {
          const slice = lineTrimmed.slice(i, i + maxCharsPerLine)
          drawText(slice, margin + innerPadding)
        }
      }
    }
  }

  pdf.save(fileName)
}

function buildHtml({ title, info, chapters }) {
  const chaptersHtml = chapters.map((chapter, index) => {
    let html = `<h2>${index + 1}. ${escapeHtml(chapter.title)}</h2>`

    if (chapter.content) {
      html += buildContentHtml(chapter.content)
    }

    if (chapter.children && chapter.children.length > 0) {
      chapter.children.forEach((sub, subIndex) => {
        html += `<h3>${index + 1}.${subIndex + 1} ${escapeHtml(sub.title)}</h3>`
        if (sub.content) {
          html += buildContentHtml(sub.content)
        }
      })
    }

    return html
  }).join('')

  let conclusionHtml = ''
  if (info) {
    const conclusionIndex = chapters.length + 1
    conclusionHtml = `<h2>${conclusionIndex}. 最终结论</h2>`
    conclusionHtml += buildContentHtml(info)
  }

  return `<div class="pdf-content">
  <h1 class="title">${escapeHtml(title)}</h1>
  ${chaptersHtml}
  ${conclusionHtml}
  <style>
    .title { text-align: center; font-size: 24px; font-weight: bold; margin-bottom: 30px; color: #000; }
    h2 { font-size: 18px; margin: 20px 0 10px 0; color: #000; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
    h3 { font-size: 16px; margin: 15px 0 8px 0; color: #333; }
    p { margin: 8px 0; text-indent: 2em; color: #333; }
    img { max-width: 100%; height: auto; display: block; margin: 10px auto; }
    table { width: 100%; border-collapse: collapse; margin: 10px 0; font-size: 12px; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
    th { background-color: #f5f5f5; font-weight: bold; }
    .middata-content { background-color: #2d2d2d; color: #f8f8f2; font-family: 'Consolas', 'Monaco', 'Courier New', monospace; font-size: 14px; line-height: 1.6; padding: 16px; white-space: pre-wrap; word-break: break-all; }
    .middata-content .log-send { color: #4ec9b0; font-weight: 500; }
    .middata-content .log-receive { color: #dcdcaa; font-weight: 500; }
  </style>
</div>`
}

function buildContentHtml(content) {
  if (!content) return ''

  if (typeof content === 'string') {
    return content.split(/<br\s*\/?>|\n/gi).map(p => `<p>${escapeHtml(p)}</p>`).join('')
  }

  if (Array.isArray(content)) {
    return content.map(item => {
      if (item.type === 'text' || !item.type) {
        const text = item.value || item.text || ''
        return text.split(/<br\s*\/?>|\n/gi).map(p => `<p>${escapeHtml(p)}</p>`).join('')
      }
      if (item.type === 'image') {
        return `<img src="${item.value}" alt="图片" style="width: ${item.width || '100%'}" />`
      }
      if (item.type === 'svg') {
        return `<div>${item.value}</div>`
      }
      if (item.type === 'list') {
        return buildTableHtml(item)
      }
      if (item.type === 'line') {
        return `<img src="${item.value}" alt="图表" style="width: ${item.width || '100%'}" />`
      }
      return ''
    }).join('')
  }

  return ''
}

function buildTableHtml(listData) {
  const { content: columns, value: data } = listData
  if (!Array.isArray(columns) || !Array.isArray(data)) return ''

  let html = '<table><thead><tr>'
  columns.forEach(col => {
    html += `<th style="width: ${col.width || 'auto'}">${escapeHtml(col.name || '')}</th>`
  })
  html += '</tr></thead><tbody>'

  data.forEach(row => {
    html += '<tr>'
    columns.forEach(col => {
      let val = row[col.key]
      if (val === null || val === undefined) val = ''
      if (col.type === 'time' && val) {
        const date = new Date(val)
        if (!isNaN(date.getTime())) {
          val = `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')} ${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}:${String(date.getSeconds()).padStart(2,'0')}`
        }
      }
      html += `<td>${escapeHtml(String(val))}</td>`
    })
    html += '</tr>'
  })

  html += '</tbody></table>'
  return html
}

function escapeHtml(str) {
  if (!str) return ''
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
