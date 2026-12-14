import Link from "next/link";
import NavBar from "@/components/section/navbar";
import AnimatedButton from "@/components/ui/animatedbutton";
import ProjectGallery from "@/components/ui/project-gallery";
import homeImg from "../../../../public/images/projects/defensebits-home.png";
import problemImg from "../../../../public/images/projects/defensebits-problem.png";
import builderImg from "../../../../public/images/projects/defensebits-circuit-builder.png";
import playgroundImg from "../../../../public/images/projects/defensebits-playground.png";

export const metadata = {
  title: "DefenseBits",
};

const builtWith = [
  "VHDL",
  "GHDL",
  "React",
  "TypeScript",
  "Vite",
  "Monaco Editor",
  "FastAPI",
  "Python",
  "SQLAlchemy",
  "PostgreSQL",
  "Docker",
];

export default function ProjectPage() {
  return (
    <main className="min-h-screen w-full bg-white text-black">
      <NavBar />
      <div className="h-16" />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <header className="mb-8">
          <h1 className="mb-2 text-4xl font-bold md:text-6xl">DefenseBits</h1>
          <div className="bg-orange-highlight h-1 w-16" />
        </header>

        <section className="mb-12">
          <h2 className="mb-3 text-2xl font-semibold md:text-3xl">Overview</h2>
          <p className="text-base leading-relaxed text-gray-600">
            DefenseBits is a website of small, auto-graded VHDL exercises for
            learning digital design. Students write VHDL in the browser, and the
            server compiles it, checks that it can be built as FPGA hardware,
            and simulates it against a reference solution.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold md:text-3xl">
            What I Did
          </h2>
          <ul className="list-inside list-disc space-y-2 text-base leading-relaxed text-gray-600">
            <li>
              Built the grader that generates a testbench for each problem and
              runs the student&apos;s design next to the reference solution.
            </li>
            <li>
              Ran every submission in a locked-down Docker container with no
              network, a read-only filesystem, and memory, CPU, and time limits.
            </li>
            <li>
              Added checks that warn about code Quartus Prime Lite would not
              accept, so passing designs also build for the DE10-Lite board.
            </li>
            <li>
              Wrote the problem set, including debugging exercises and waveform
              problems with timing diagrams.
            </li>
            <li>
              Built the browser app with accounts, saved progress, a playground,
              and a gate-level circuit builder that exports VHDL.
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="mb-3 text-2xl font-semibold md:text-3xl">
            How It Works
          </h2>
          <p className="text-base leading-relaxed text-gray-600">
            Each submission is pre-checked, then compiled and simulated with
            GHDL against the reference design on the same inputs, and finally
            synthesized to confirm it is real hardware. The result comes back as
            a pass, the first mismatch, or a compile error with line numbers,
            along with a waveform of the expected and actual outputs.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="mb-3 text-2xl font-semibold md:text-3xl">
            Built With
          </h2>
          <div className="flex flex-wrap gap-2">
            {builtWith.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        <ProjectGallery
          images={[
            {
              src: problemImg,
              alt: "DefenseBits problem page with the VHDL editor",
              caption: "Problem Page and Editor",
            },
            {
              src: builderImg,
              alt: "DefenseBits schematic builder with a half adder",
              caption: "Schematic Builder",
            },
            {
              src: playgroundImg,
              alt: "DefenseBits playground with a counter design",
              caption: "Playground",
            },
            {
              src: homeImg,
              alt: "DefenseBits home page",
              caption: "Home Page",
            },
          ]}
        />

        <footer className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="https://defensebits.brian-ngo.com"
              target="_blank"
              className="text-lg underline"
            >
              Visit DefenseBits
            </Link>
          </div>
          <Link href="/projects">
            <AnimatedButton variant="white">Back</AnimatedButton>
          </Link>
        </footer>
      </div>
    </main>
  );
}
