import { motion } from "framer-motion";
import campusImg from "../assets/university_college_campus_building.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function AboutCollegeSection() {
  return (
    <section
      id="about"
      className="w-full bg-[#ffffff]"
      style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        {/* Top label */}
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-4 text-xs font-semibold uppercase tracking-[1px] text-[#787671]"
        >
          About the college
        </motion.p>

        {/* Heading */}
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-6 text-3xl font-semibold leading-tight tracking-[-0.5px] text-[#1a1a1a] md:text-[36px] md:leading-[1.20]"
        >
          A place where curiosity meets craft
        </motion.h2>

        {/* Split layout: text left, image right */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-14">
          {/* Text column */}
          <div className="flex-1">
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mb-6 text-base font-normal leading-[1.55] text-[#37352f] md:text-[16px]"
            >
              Founded with a mission to make quality education accessible, our
              college blends rigorous academics with hands-on experience. We
              believe students learn best when theory is paired with real-world
              projects, mentorship, and a supportive community.
            </motion.p>

            <motion.p
              custom={3}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mb-8 text-base font-normal leading-[1.55] text-[#37352f] md:text-[16px]"
            >
              From modern labs to collaborative study spaces, every corner of the
              campus is designed to help you focus, experiment, and grow. Our
              faculty bring industry expertise into the classroom, ensuring
              graduates are ready for what comes next.
            </motion.p>

            {/* Stats row */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-wrap gap-6"
            >
              {[
                { value: "12+", label: "Years of excellence" },
                { value: "50+", label: "Expert faculty" },
                { value: "3,000+", label: "Students enrolled" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="min-w-[8rem] rounded-xl border border-[#e5e3df] bg-[#fafaf9] px-5 py-4"
                >
                  <div className="text-2xl font-semibold tracking-[-0.5px] text-[#1a1a1a]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm font-normal leading-[1.50] text-[#5d5b54]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Image column */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="w-full md:w-[45%]"
          >
            <div className="overflow-hidden rounded-2xl border border-[#e5e3df]">
              <img
                src={campusImg}
                alt="College campus building"
                className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105 md:h-80"
                loading="lazy"
              />
            </div>
            <p className="mt-3 text-sm font-normal leading-[1.50] text-[#787671]">
              Our main campus — a hub for learning, events, and student life.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
