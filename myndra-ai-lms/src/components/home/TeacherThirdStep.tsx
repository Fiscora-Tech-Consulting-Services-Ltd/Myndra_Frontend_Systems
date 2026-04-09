import styles from './step3.module.css'

export default function Step3() {
  return (
    <div className={styles.container}>
      <h1>Expand your reach</h1>

      <div className={styles.option}>Not at the moment</div>
      <div className={styles.option}>Small following</div>
      <div className={styles.option}>Large following</div>

      <button className={styles.btn}>Finish</button>
    </div>
  )
}