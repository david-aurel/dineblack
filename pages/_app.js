import '../css/base.css'
import { LanguageProvider } from '../components/LanguageSelector'

function MyApp({ Component, pageProps }) {
  return (
    <LanguageProvider>
      <Component {...pageProps} />
    </LanguageProvider>
  )
}

export default MyApp
