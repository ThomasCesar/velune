import { Button } from './ui/button'
import { useRegisterSW } from 'virtual:pwa-register/react'

export default function UpdateButton() {

  // ### HOOKS

  const {
    offlineReady: [],
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log('SW Registered: ' + r)
    },
    onRegisterError(error) {
      console.log('SW registration error', error)
    },
  })

  // ### THE BUTTON

  return (
    <Button variant={'outline'} onClick={() => updateServiceWorker(true)} disabled={!needRefresh} >{needRefresh ? <>UPDATE</> : <>NO UPDATE</>}</Button>
  )
}