import '@fontsource-variable/montserrat'
import './globals.css'

export const metadata = {
  title: 'Organo Pará | Fertilizantes orgânicos',
  description: 'A força da Amazônia. O futuro da sua terra. Conheça os fertilizantes orgânicos da Organo Pará.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
