import * as React from "react"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

type ToasterToast = {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactElement
  open?: boolean
  onOpenChange?: (open: boolean) => void
  variant?: "default" | "destructive"
}

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
} as const

let count = 0
function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

type State = { toasts: ToasterToast[] }

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>()
const listeners: ((state: State) => void)[] = []
let memoryState: State = { toasts: [] }

function dispatch(action: { type: string; toast?: ToasterToast; toastId?: string }) {
  switch (action.type) {
    case actionTypes.ADD_TOAST:
      memoryState = { toasts: [action.toast!, ...memoryState.toasts].slice(0, TOAST_LIMIT) }
      break
    case actionTypes.UPDATE_TOAST:
      memoryState = { toasts: memoryState.toasts.map(t => t.id === action.toast!.id ? { ...t, ...action.toast } : t) }
      break
    case actionTypes.DISMISS_TOAST:
      memoryState = { toasts: memoryState.toasts.map(t => (!action.toastId || t.id === action.toastId) ? { ...t, open: false } : t) }
      break
    case actionTypes.REMOVE_TOAST:
      memoryState = { toasts: action.toastId ? memoryState.toasts.filter(t => t.id !== action.toastId) : [] }
      break
  }
  listeners.forEach(listener => listener(memoryState))
}

function toast(props: Omit<ToasterToast, "id">) {
  const id = genId()
  const update = (p: ToasterToast) => dispatch({ type: actionTypes.UPDATE_TOAST, toast: { ...p, id } })
  const dismiss = () => dispatch({ type: actionTypes.DISMISS_TOAST, toastId: id })
  dispatch({ type: actionTypes.ADD_TOAST, toast: { ...props, id, open: true, onOpenChange: (open) => { if (!open) dismiss() } } })
  return { id, dismiss, update }
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState)
  React.useEffect(() => {
    listeners.push(setState)
    return () => { const index = listeners.indexOf(setState); if (index > -1) listeners.splice(index, 1) }
  }, [state])
  return { ...state, toast, dismiss: (toastId?: string) => dispatch({ type: actionTypes.DISMISS_TOAST, toastId }) }
}

export { useToast, toast }

