import Link from '@components/links/Link'
import { buttonStylesForGreenLinkElement } from '@components/links/styles'
import { useOptInConsent } from './useOptInConsent'

export const OptOut = () => {
  const [consent, setConsent] = useOptInConsent()
  if (!consent) {
    if (consent == null) {
      return (
        <div className="mt-5">
          <p>Sie haben der Datenverarbeitung durch MapTiler nicht zugestimmt.</p>
        </div>
      )
    }
    return (
      <div className="mt-5">
        <p>
          Sie haben die{' '}
          <Link href="https://www.maptiler.com/privacy-policy/">
            Datenschutzbestimmungen von MapTiler
          </Link>{' '}
          und diese Datenschutzerklärung abgelehnt. Hier können Sie zustimmen.
        </p>
        <button
          className={buttonStylesForGreenLinkElement}
          type="button"
          onClick={() => {
            setConsent(true)
          }}
        >
          Ja, ich stimme zu
        </button>
      </div>
    )
  }
  return (
    <div className="mt-5">
      <p>
        Sie haben der{' '}
        <Link href="https://www.maptiler.com/privacy-policy/">
          Datenschutzbestimmungen von MapTiler
        </Link>{' '}
        und dieser Datenschutzerklärung zugestimmt. Hier können Sie Ihre Einwilligung zurückziehen.
      </p>
      <button
        className={buttonStylesForGreenLinkElement}
        type="button"
        onClick={() => {
          setConsent(false)
        }}
      >
        Einwilligung Zurückziehen
      </button>
    </div>
  )
}
