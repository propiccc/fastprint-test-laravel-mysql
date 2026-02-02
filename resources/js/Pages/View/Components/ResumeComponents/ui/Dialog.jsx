import React from 'react'

const Dialog = ({ open = false, onOpenChange, children }) => {
  React.useEffect(() => {
    if (open) {
      document.getElementById('dialog_modal')?.showModal?.()
    } else {
      document.getElementById('dialog_modal')?.close?.()
    }
  }, [open])

  return (
    <dialog id="dialog_modal" className="modal" onClose={() => onOpenChange?.(false)}>
      <div className="modal-box">
        {children}
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={() => onOpenChange?.(false)}>close</button>
      </form>
    </dialog>
  )
}

const DialogTrigger = ({ onClick, ...props }) => {
  return (
    <button
      onClick={onClick}
      {...props}
    />
  )
}

const DialogContent = ({ className = '', ...props }) => {
  return (
    <div
      className={`modal-box ${className}`}
      {...props}
    />
  )
}

const DialogHeader = ({ className = '', ...props }) => {
  return (
    <div
      className={`mb-4 ${className}`}
      {...props}
    />
  )
}

const DialogTitle = ({ className = '', ...props }) => {
  return (
    <h3
      className={`font-bold text-lg ${className}`}
      {...props}
    />
  )
}

const DialogDescription = ({ className = '', ...props }) => {
  return (
    <p
      className={`text-sm text-base-content/70 ${className}`}
      {...props}
    />
  )
}

const DialogFooter = ({ className = '', ...props }) => {
  return (
    <div
      className={`modal-action ${className}`}
      {...props}
    />
  )
}

export default Dialog
export { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter }
