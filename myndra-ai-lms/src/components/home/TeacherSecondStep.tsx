import styles from "./TeacherSecondStep.css";

export default function Step2() {
  return (
    <div className={styles.container}>
      <h1>Create a course</h1>

      <div className={styles.option}>I'm a beginner</div>
      <div className={styles.option}>I have some knowledge</div>
      <div className={styles.option}>I'm experienced</div>
      <div className={styles.option}>I have videos ready</div>

      <button className={styles.btn}>Continue</button>
    </div>
  )
}