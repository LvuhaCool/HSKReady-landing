import { motion, type MotionProps } from "motion/react";

import styles from "./About.module.css";

const fadeUpAnimation: MotionProps = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some", margin: "0px 0px 0px 0px" },
  transition: { duration: 0.6, ease: "easeOut" },
};

const childrenUp = ["学", "想", "觉", "意", "开", "会", "题", "难", "用", "经"];

const childrenDown = [
  "变",
  "解",
  "决",
  "感",
  "情",
  "相",
  "认",
  "为",
  "常",
  "特",
];

function About() {
  return (
    <div className={styles.wrapper}>
      <motion.h1 className={styles.heading} {...fadeUpAnimation}>
        What is HSKReady?
      </motion.h1>

      <div className={styles.contentWrapper}>
        <div className={styles.description}>
          <motion.p className="long-text" {...fadeUpAnimation}>
            The hardest part of studying Mandarin is, without question,
            memorizing characters. If you've ever taken the standard Chinese
            exam (HSK), you know that the fourth level alone requires you to
            have memorized <span className="inTextBold">over a thousand</span>{" "}
            of them. If you want to learn new characters quickly while retaining
            the old ones, you need a good system.
          </motion.p>
          <motion.p className={"long-text"} {...fadeUpAnimation}>
            <span className="inTextBold">That's why we created HSKReady.</span>{" "}
            It's an app that lets you memorize characters in a blink of an eye
            using modern study techniques. You can read more about them in the{" "}
            <a href="#!" className="inTextLink">
              Science
            </a>{" "}
            section.
          </motion.p>
        </div>
      </div>
    </div>
  );
}

export default About;
