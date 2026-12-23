import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

/** Shows the current sort; clicking it lists the other sorts underneath. */
function SortDropdown({ sorters, value, onChange }) {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)
  const buttonRef = useRef(null)

  const otherKeys = Object.keys(sorters).filter((key) => key !== value)

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return

    const onMouseDown = (event) => {
      if (!wrapperRef.current.contains(event.target)) setOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current.focus()
    }

    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const selectSort = (key) => {
    onChange(key)
    setOpen(false)
    buttonRef.current.focus()
  }

  return (
    <div ref={wrapperRef} className="relative w-52 text-[15px] text-primary">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-label={`Sort by: ${sorters[value].label}`}
        onClick={() => setOpen(!open)}
        className="flex h-10 w-full cursor-pointer items-center justify-between rounded-[2px] border border-primary bg-white px-4 outline-none focus-visible:ring-1 focus-visible:ring-primary"
      >
        {sorters[value].label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} strokeWidth={1.5} />
      </button>

      {open && (
        <ul className="absolute inset-x-0 top-full z-20 divide-y divide-line border border-t-0 border-line bg-white">
          {otherKeys.map((key) => (
            <li key={key}>
              <button
                type="button"
                onClick={() => selectSort(key)}
                className="h-10 w-full cursor-pointer px-4 text-left outline-none hover:bg-primary/5 focus-visible:bg-primary/5"
              >
                {sorters[key].label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default SortDropdown
