import {
  COPY,
  type Lang,
} from "./content/VolunteerMainContent";

import VolunteerForm from "./VolunteerForm";
import { motion, type Variants } from "framer-motion";
import { Link } from "react-router-dom";
import StableImageReveal from "../../components/media/StableImageReveal";
import { involvementMedia } from "./media";

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type VolunteerProps = {
  lang: Lang;
};

/* -------------------------------------------------------------------------- */
/*                                Animation                                   */
/* -------------------------------------------------------------------------- */


const pageMotion: Variants = {
  hidden: {},
  show: {},
};

const sectionMotion: Variants = {
  hidden: {},
  show: {},
};

const imageMotion: Variants = {
  hidden: {},
  show: {},
};

function Volunteer({ lang }: VolunteerProps) {
  const safeLang: Lang = lang === "mn" ? "mn" : "en";
  const copy = COPY[safeLang];

  const scrollToApplication = () => {
    document.getElementById("volunteer-opportunities")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main
      className="min-h-screen overflow-x-clip"
      style={{
        backgroundColor: "#303824",
      }}
    >
      <motion.div
        variants={pageMotion}
        initial="hidden"
        animate="show"
        className="
          grid
          min-h-screen
          lg:grid-cols-2
        "
      >
        {/* ================================================================== */}
        {/* Top Left — Photo                                                   */}
        {/* ================================================================== */}

        <motion.section
          variants={imageMotion}
          className="
            order-2
            relative
            min-h-[340px]
            overflow-hidden
            sm:min-h-[440px]
            lg:order-1
            lg:min-h-[95vh]
          "
        >
          <StableImageReveal
            src={involvementMedia.volunteer.topLeft}
            alt=""
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="
              absolute
              inset-0
              h-full
              w-full
              object-cover
              object-center
            "
          />
        </motion.section>

        {/* ================================================================== */}
        {/* Top Right — Introduction                                           */}
        {/* ================================================================== */}

        <motion.section
          variants={sectionMotion}
          className="
            order-1
            flex
            bg-[#303824]
            px-6
            pb-16
            pt-36
            text-[#fffaf0]
            sm:px-8
            sm:pt-40
            md:px-10
            lg:order-2
            lg:min-h-[95vh]
            lg:items-center
            lg:px-14
            lg:pb-16
            lg:pt-40
            xl:px-20
          "
        >
          <div className="mx-auto w-full max-w-[620px]">
            <h1
              className="
                text-3xl
                font-normal
                leading-[1.08]
                tracking-tight
                sm:text-4xl
                md:text-5xl
              "
            >
              {copy.heading}
            </h1>

            <p
              className="
                mt-6
                max-w-xl
                text-[15px]
                leading-8
                text-[#e9e2d1]
                md:text-base
              "
            >
              {copy.body}
            </p>

            <button
              type="button"
              onClick={scrollToApplication}
              className="
                mt-8
                border
                border-[#fffaf0]
                bg-[#fffaf0]
                px-5
                py-3
                text-[10px]
                font-medium
                uppercase
                tracking-[0.16em]
                text-[#303824]
                transition-colors
                duration-200
                hover:bg-transparent
                hover:text-[#fffaf0]
              "
            >
              {copy.applyButton}
            </button>

            <div
              className="
                mt-8
                max-w-lg
                border-t
                border-[#fffaf0]/15
                pt-6
              "
            >
              <p
                className="
                  max-w-md
                  text-sm
                  leading-7
                  text-[#cfc8b5]
                "
              >
                {copy.galleryText}
              </p>

              <Link
                to="/gallery"
                className="
                  mt-4
                  inline-block
                  border
                  border-[#fffaf0]/40
                  px-5
                  py-3
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.16em]
                  text-[#fffaf0]
                  no-underline
                  transition-colors
                  duration-200
                  hover:border-[#fffaf0]
                  hover:bg-[#fffaf0]
                  hover:text-[#303824]
                "
              >
                {copy.galleryButton}
              </Link>
            </div>
          </div>
        </motion.section>

        {/* ================================================================== */}
        {/* Bottom Left — Application                                        */}
        {/* ================================================================== */}

        <motion.section
          id="volunteer-opportunities"
          variants={sectionMotion}
          className="
            order-3
            flex
            scroll-mt-24
            bg-[#fffaf0]
            px-6
            py-14
            text-[#303824]
            sm:px-8
            md:px-10
            lg:min-h-[75vh]
            lg:px-14
            lg:py-12
            xl:px-20
          "
        >
          <div
            className="
              mx-auto
              flex
              w-full
              max-w-[660px]
              flex-col
              lg:min-h-0
            "
          >
            <VolunteerForm lang={safeLang} />
          </div>
        </motion.section>

        {/* ================================================================== */}
        {/* Bottom Right — Photo                                               */}
        {/* ================================================================== */}

        <motion.section
          variants={imageMotion}
          className="
            order-4
            relative
            min-h-[340px]
            overflow-hidden
            sm:min-h-[440px]
            lg:min-h-[75vh]
          "
        >
          <StableImageReveal
            src={involvementMedia.volunteer.bottomRight}
            alt=""
            loading="lazy"
            decoding="async"
            className="
              absolute
              inset-0
              h-full
              w-full
              object-cover
              object-center
            "
          />
        </motion.section>
      </motion.div>
    </main>
  );
}

export default Volunteer;
