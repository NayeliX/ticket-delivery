import './App.css'
import html2canvas from 'html2canvas'
import Ticket from './components/Ticket.jsx'

function App() {

  const handleGenerarTicket = async () => {
    // Quitar el foco de cualquier input/select para evitar resaltados raros
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }

    const element = document.getElementById('ticket')
    if (!element) return
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        onclone(clonedDoc) {
          // En la captura, reemplazamos cada <select> de descripción por solo el texto seleccionado
          const selects = clonedDoc.querySelectorAll('.description-select')
          selects.forEach((clonedSelect) => {
            if (clonedSelect instanceof HTMLSelectElement) {
              const text =
                clonedSelect.options[clonedSelect.selectedIndex]?.text || ''
              const span = clonedDoc.createElement('span')
              span.textContent = text
              span.style.display = 'inline-block'
              span.style.padding = '2px 4px'
              span.style.fontSize = '11px'
              span.style.backgroundColor = '#ffffff'
              span.style.whiteSpace = 'nowrap'
              if (clonedSelect.parentNode) {
                clonedSelect.parentNode.replaceChild(span, clonedSelect)
              }
            }
          })
          // Ocultar botones de acción en la captura
          clonedDoc.querySelectorAll('.no-capture').forEach((el) => {
            if (el instanceof HTMLElement) el.style.display = 'none'
          })
        },
      })
      canvas.toBlob((blob) => {
        if (!blob) return
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `ticket-${Date.now()}.png`
        a.click()
        URL.revokeObjectURL(url)
      }, 'image/png')
    } catch (err) {
      console.error('Error al generar el ticket:', err)
    }
  }

  return (
    <div className="max-w-[400px] mx-auto min-h-screen flex flex-col items-center">
      <Ticket />
      <button
        type="button"
        onClick={handleGenerarTicket}
        className="mt-[10px] w-full py-[3px] px-[4px] bg-[#0000FF] hover:bg-[#00000F] text-[#F4F4F4] font-semibold rounded-[50px]"
      >
        Generar ticket
      </button>
    </div>
  )
}

export default App
