export default function Home() {
  return (
    <main style={styles.main}>
      <section style={styles.hero}>
        <h1 style={styles.logo}>FLUXR</h1>
        <p style={styles.tagline}>منصتك الذكية للتدريب على القدرات</p>

        <h2 style={styles.title}>
          اكتشف نقاط ضعفك في القدرات وتدرّب عليها بذكاء
        </h2>

        <p style={styles.text}>
          ابدأ باختبار مجاني، واحصل على تحليل لمستواك ونقاط ضعفك.
          بعدها تقدر تشترك للحصول على خطة تدريب وتمارين أكثر.
        </p>

        <button style={styles.button}>ابدأ الاختبار المجاني</button>
      </section>
    </main>
  );
}

const styles = {
  main: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0F0A1E, #2A124A)",
    color: "white",
    fontFamily: "Arial, sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
    direction: "rtl",
  },
  hero: {
    maxWidth: "700px",
    textAlign: "center",
  },
  logo: {
    fontSize: "64px",
    letterSpacing: "6px",
    marginBottom: "10px",
    color: "#EC4899",
  },
  tagline: {
    color: "#C084FC",
    fontSize: "18px",
    marginBottom: "30px",
  },
  title: {
    fontSize: "36px",
    marginBottom: "20px",
  },
  text: {
    fontSize: "20px",
    lineHeight: "1.8",
    color: "#E5E7EB",
  },
  button: {
    marginTop: "30px",
    padding: "15px 28px",
    borderRadius: "999px",
    border: "none",
    background: "linear-gradient(90deg, #A855F7, #EC4899)",
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
