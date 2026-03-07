import { useState } from 'react'

const PRICE_BY_SIZE = { pequena: 9, mediana: 18, grande: 35 }

function Ticket() {
  const [clientName, setClientName] = useState('')
  const [orderType, setOrderType] = useState('delivery')
  const [paymentMethod, setPaymentMethod] = useState('yape')
  const [items, setItems] = useState([{ size: 'pequena', quantity: 1 }])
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

  const updateItem = (index, field, value) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    )
  }

  const addItem = () => {
    setItems((prev) => [...prev, { size: 'pequena', quantity: 1 }])
  }

  const removeItem = (index) => {
    if (items.length <= 1) return
    setItems((prev) => prev.filter((_, i) => i !== index))
  }

  const itemTotal = items.reduce(
    (sum, item) => sum + item.quantity * PRICE_BY_SIZE[item.size],
    0
  )
  const deliveryAmount = orderType === 'delivery' ? deliveryPrice : 0
  const grandTotal = itemTotal + deliveryAmount

  return (
    <div
      className="w-full max-w-md bg-white shadow-md border border-[#474b4e] px-[20px] py-[20px]"
      id="ticket"
    >
      {/* Logo y encabezado */}
      <div className="flex flex-col items-center gap-2">
        <div className="w-[60px] h-auto flex items-center justify-center">
          <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
        </div>
        <p className="text-[11px]  uppercase text-[#474b4e]">
          Comida por Delivery / Recojo
        </p>
      </div>

      <hr className="my-[4px] border-[#474b4e]" />

      {/* Datos del cliente */}
      <div className="space-y-[2px] text-[12px] text-left">
        <p>
          <span className="font-semibold">Cliente:</span>{' '}
          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder=""
            className="border-0 border-b border-[#474b4e] bg-transparent outline-none focus:ring-0 focus:border-[#474b4e] min-w-[180px]"
          />
        </p>
        <p className="flex flex-col">
          <span>
            <span className="font-semibold">Fecha:</span> {dateString}
          </span>
          <span>
            <span className="font-semibold">Hora:</span> {timeString}
          </span>
        </p>
      </div>

      {/* Tipo de pedido */}
      <div className="mt-[2px] space-y-[2px] text-[12px] text-left">
        <p className="font-semibold">Tipo de pedido:</p>
        <div className="flex gap-[6px] items-center">
          <label className="flex items-center gap-1">
            <input
              type="radio"
              name="orderType"
              value="delivery"
              checked={orderType === 'delivery'}
              onChange={() => setOrderType('delivery')}
              className="accent-black"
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
              className="accent-black"
            />
            <span>Recojo</span>
          </label>
        </div>
      </div>

      

      {/* Tabla de productos */}
      <div className="mt-[16px]">
        <div className="grid grid-cols-[1.7fr_0.5fr_0.8fr_0.8fr] text-[11px] font-semibold tracking-[0.15em] uppercase border-b border-[#474b4e] pb-[1px] mb-[10px]">
          <span className="text-left">Descripción</span>
          <span className="text-center">Cant</span>
          <span className="text-center">Precio</span>
          <span className="text-right">Total</span>
        </div>

        <div className="pt-[3px] pb-[6px] text-[12px] space-y-2">
          {items.map((item, index) => {
            const price = PRICE_BY_SIZE[item.size]
            const lineTotal = item.quantity * price
            return (
              <div
                key={index}
                className="grid grid-cols-[1.7fr_0.5fr_0.8fr_0.8fr_auto] items-center gap-x-2 gap-y-1"
              >
                <span>
                  <select
                    className="description-select text-[11px] w-full border-0 bg-white outline-none focus:ring-0"
                    value={item.size}
                    onChange={(e) => updateItem(index, 'size', e.target.value)}
                  >
                    <option value="pequena">Cancha achicharronada SOLITARIO</option>
                    <option value="mediana">Cancha achicharronada JUNTITOS</option>
                    <option value="grande">Cancha achicharronada TODITOS</option>
                  </select>
                </span>
                <span className="text-center">
                  <input
                    type="text"
                    value={item.quantity}
                    onChange={(e) => {
                      updateItem(index, "quantity", e.target.value)
                    }}
                    onBlur={() => {
                      if (!item.quantity) {
                        updateItem(index, "quantity", "1")
                      }
                    }}
                    className="w-[40px] text-center px-[1px] py-[0.5px] border-0 outline-none focus:ring-0"
                  />
                </span>
                <span className="text-center">s/ {price.toFixed(2)}</span>
                <span className="text-right">s/ {lineTotal.toFixed(2)}</span>
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  disabled={items.length <= 1}
                  className="no-capture text-[#474b4e] hover:text-red-600 disabled:opacity-40 disabled:cursor-not-allowed p-0.5"
                  title="Quitar ítem"
                  aria-label="Quitar ítem"
                >
                  ✕
                </button>
              </div>
            )
          })}
        </div>
        <button
          type="button"
          onClick={addItem}
          className="no-capture mt-1 text-[11px] text-[#474b4e] border border-dashed border-[#474b4e] rounded px-2 py-1 hover:bg-gray-100"
        >
          + Agregar ítem
        </button>
      </div>

      <hr className="border-[#474b4e]" />

      {/* Resumen de montos */}
      <div className="mt-[4px] space-y-[2px] text-[12px]">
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
              className="w-[50px] text-right border-0 px-[1px] py-[0.5px] outline-none focus:ring-0 focus:border-[#474b4e]"
            />
          ) : (
            <span id="delivery-price">s/ {deliveryAmount.toFixed(2)}</span>
          )}
        </div>
        <div className="flex justify-between mt-[2px]">
          <span className="tracking-[0.15em] uppercase" style={{ fontWeight: 'bold' }}>Total a pagar</span>
          <span style={{ fontWeight: 'bold' }}>s/ {grandTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Forma de pago */}
      <div className="mt-[16px] text-[12px] space-y-[2px]">
        <p className="font-semibold text-left">Forma de pago:</p>
        <div className="flex gap-[6px] items-center">
          <label className="flex items-center gap-[1px]">
            <input
              type="radio"
              name="paymentMethod"
              value="efectivo"
              checked={paymentMethod === 'efectivo'}
              onChange={() => setPaymentMethod('efectivo')}
              className="accent-black"
            />
            <span>Efectivo</span>
          </label>
          <label className="flex items-center gap-[1px]">
            <input
              type="radio"
              name="paymentMethod"
              value="yape"
              checked={paymentMethod === 'yape'}
              onChange={() => setPaymentMethod('yape')}
              className="accent-black"
            />
            <span>Yape</span>
          </label>
          <label className="flex items-center gap-[1px]">
            <input
              type="radio"
              name="paymentMethod"
              value="plin"
              checked={paymentMethod === 'plin'}
              onChange={() => setPaymentMethod('plin')}
              className="accent-black"
            />
            <span>Plin</span>
          </label>
        </div>
      </div>

      {/* Mensaje final */}
      <p className="mt-[16px] text-center text-[11px] tracking-[0.25em] uppercase">
        Gracias por su preferencia <span className="text-[#F44336]">❤</span>
      </p>
    </div>
  )
}

export default Ticket

