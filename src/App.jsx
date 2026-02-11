import './App.css'
import { useState } from 'react'
import html2canvas from 'html2canvas'

function App() {
  const [clientName, setClientName] = useState('')
  const [orderType, setOrderType] = useState('delivery')
  const [paymentMethod, setPaymentMethod] = useState('yape')
  const [size, setSize] = useState('pequena')
  const [quantity, setQuantity] = useState(1)
  const [deliveryPrice, setDeliveryPrice] = useState(0)

  const [dateString] = useState(() => {
    const now = new Date()
    const day = String(now.getDate()).padStart(2, '0')
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const year = now.getFullYear()
    return `${day} / ${month} / ${year}`
  })

  const [timeString] = useState(() => {
    const now = new Date()
    let hours = now.getHours()
    const minutes = String(now.getMinutes()).padStart(2, '0')
    const ampm = hours >= 12 ? 'PM' : 'AM'
    hours = hours % 12 || 12
    return `${hours}:${minutes} ${ampm}`
  })

  const price = size === 'pequena' ? 9 : size === 'mediana' ? 18 : 35
  const itemTotal = quantity * price
  const deliveryAmount = orderType === 'delivery' ? deliveryPrice : 0
  const grandTotal = itemTotal + deliveryAmount

  const handleGenerarTicket = async () => {
    const element = document.getElementById('ticket')
    if (!element) return
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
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
    <div className="">
      <div className="" id="ticket">
        {/* Logo y encabezado */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-[60px] h-auto flex items-center justify-center">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
          </div>
          <p className="text-[11px]  uppercase text-gray-700">
            Comida por Delivery / Recojo
          </p>
        </div>

        <hr className="my-4 border-gray-300" />

        {/* Datos del cliente */}
        <div className="space-y-1 text-[12px] text-left">
          <p>
            <span className="font-semibold">Cliente:</span>{' '}
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder=""
              className="border-0 border-b border-gray-400 bg-transparent outline-none focus:ring-0 focus:border-gray-600 min-w-[180px]"
            />
          </p>
          <p className="flex flex-col">
            <span>
              <span className="font-semibold">Fecha:</span> {dateString}
            </span>
          </p>
          <p className="flex flex-col">
            <span>
              <span className="font-semibold">Hora:</span> {timeString}
            </span>
          </p>
        </div>

        {/* Tipo de pedido */}
        <div className="mt-4 space-y-1 text-[12px] text-left">
          <p className="font-semibold">Tipo de pedido:</p>
          <div className="flex gap-6 items-center">
            <label className="flex items-center gap-1">
              <input
                type="radio"
                name="orderType"
                value="delivery"
                checked={orderType === 'delivery'}
                onChange={() => setOrderType('delivery')}
                className="accent-amber-600"
              />
              <span>Delivery</span>
            </label>
            <label className="flex items-center gap-1">
              <input
                type="radio"
                name="orderType"
                value="recojo"
                checked={orderType === 'recojo'}
                onChange={() => setOrderType('recojo')}
                className="accent-amber-600"
              />
              <span>Recojo</span>
            </label>
          </div>
        </div>

        <hr className="my-4 border-gray-300" />

        {/* Tabla de productos */}
        <div className="mt-6">
          <div className="grid grid-cols-[1.7fr_0.5fr_0.8fr_0.8fr] text-[11px] font-semibold tracking-[0.15em] uppercase border-b border-gray-300 pb-1 mb-[10px]">
            <span className="text-left">Descripción</span>
            <span className="text-center">Cant</span>
            <span className="text-center">Precio</span>
            <span className="text-right">Total</span>
          </div>

          <div className="pt-3 pb-6 text-[12px]">
            <div className="grid grid-cols-[1.7fr_0.5fr_0.8fr_0.8fr] items-start gap-y-1">
              <span>
                <select
                  className="px-1 py-0.5 text-[11px] w-full border-0 bg-white outline-none focus:ring-0"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                >
                  <option value="pequena">Cancha achicharronada SOLITARIO</option>
                  <option value="mediana">Cancha achicharronada JUNTITOS</option>
                  <option value="grande">Cancha achicharronada TODITOS</option>
                </select>
              </span>
              <span className="text-center">
                <input
                  id="cantidad"
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => {
                    const soloNumeros = e.target.value.replace(/\D/g, '')
                    setQuantity(Math.max(1, parseInt(soloNumeros, 10) || 1))
                  }}
                  onKeyDown={(e) => {
                    if (['e', 'E', '+', '-', '.', ','].includes(e.key)) e.preventDefault()
                  }}
                  className="w-12 text-center px-1 py-0.5 border-0 bg-white outline-none focus:ring-0"
                />
              </span>
              <span id="precio" className="text-center">
                s/ {price.toFixed(2)}
              </span>
              <span id="total" className="text-right">s/ {itemTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <hr className="border-gray-300" />

        {/* Resumen de montos */}
        <div className="mt-4 space-y-1 text-[12px]">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>s/ {itemTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span id="delivery">Delivery</span>
            {orderType === 'delivery' ? (
              <input
                id="delivery-price"
                type="number"
                min={0}
                step="0.01"
                value={deliveryPrice}
                onChange={(e) => {
                  let v = e.target.value.replace(/[^\d.]/g, '')
                  const partes = v.split('.')
                  if (partes.length > 2) v = partes[0] + '.' + partes.slice(1).join('')
                  const [head, tail] = v.split('.')
                  if (tail && tail.length > 2) v = head + '.' + tail.slice(0, 2)
                  setDeliveryPrice(parseFloat(v) || 0)
                }}
                onKeyDown={(e) => {
                  if (['e', 'E', '+', '-', ','].includes(e.key)) e.preventDefault()
                }}
                className="w-20 text-right border border-gray-300 rounded px-1 py-0.5"
              />
            ) : (
              <span id="delivery-price">s/ {deliveryAmount.toFixed(2)}</span>
            )}
          </div>
          <div className="flex justify-between font-semibold mt-2">
            <span className="tracking-[0.15em] uppercase font-bold">Total a pagar</span>
            <span className="font-bold">s/ {grandTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Forma de pago */}
        <div className="mt-6 text-[12px] space-y-1">
          <p className="font-semibold text-left">Forma de pago:</p>
          <div className="flex gap-6 items-center">
            <label className="flex items-center gap-1">
              <input
                type="radio"
                name="paymentMethod"
                value="efectivo"
                checked={paymentMethod === 'efectivo'}
                onChange={() => setPaymentMethod('efectivo')}
                className="accent-amber-600"
              />
              <span>Efectivo</span>
            </label>
            <label className="flex items-center gap-1">
              <input
                type="radio"
                name="paymentMethod"
                value="yape"
                checked={paymentMethod === 'yape'}
                onChange={() => setPaymentMethod('yape')}
                className="accent-amber-600"
              />
              <span>Yape</span>
            </label>
            <label className="flex items-center gap-1">
              <input
                type="radio"
                name="paymentMethod"
                value="plin"
                checked={paymentMethod === 'plin'}
                onChange={() => setPaymentMethod('plin')}
                className="accent-amber-600"
              />
              <span>Plin</span>
            </label>
          </div>
        </div>

        {/* Mensaje final */}
        <p className="mt-8 text-center text-[11px] tracking-[0.25em] uppercase">
          Gracias por su preferencia <span className="text-red-500">❤</span>
        </p>
      </div>

      <button
        type="button"
        onClick={handleGenerarTicket}
        className="mt-6 w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors"
      >
        Generar ticket
      </button>
    </div>
  )
}

export default App
