import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Herramienta académica &middot; Asuntos Legales y Éticos &middot;{' '}
        Tratamiento conforme a la <strong>Ley 1581 de 2012</strong> y{' '}
        <strong>Decreto 1377 de 2013</strong>
      </p>
    </footer>
  )
}
